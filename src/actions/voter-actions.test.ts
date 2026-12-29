/**
 * Runs the real voter actions against a fake Appwrite server to prove a stranger cannot read or approve voters.
 */

import { createServer, type IncomingMessage, type Server, type ServerResponse } from "node:http";
import type { AddressInfo } from "node:net";
import { afterAll, beforeAll, beforeEach, expect, test, vi } from "vitest";

const state = vi.hoisted(() => ({ session: "", updates: [] as string[] }));

vi.mock("next/headers", () => ({
    cookies: () => ({ get: () => (state.session ? { value: state.session } : undefined) }),
}));

const ENROLLMENT = { $id: "enrollment1", $createdAt: "2024-11-01T00:00:00Z", userID: "voter", electionId: "election1", status: "pending" };
const VOTER = { $id: "registration1", userID: "voter", firstName: "Fake", lastName: "Voter", email: "voter@example.com" };

let server: Server;
let actions: typeof import("./voter-actions");

function respond(request: IncomingMessage, response: ServerResponse) {
    const path = request.url!.split("?")[0];
    const routes: Record<string, unknown> = {
        "/account": { $id: request.headers["x-appwrite-session"], name: "", email: "" },
        "/databases/db/collections/elections/documents/election1": { $id: "election1", owner: "owner" },
        "/databases/db/collections/enrollments/documents": { total: 1, documents: [ENROLLMENT] },
        "/databases/db/collections/enrollments/documents/enrollment1": ENROLLMENT,
        "/databases/db/collections/voters/documents": { total: 1, documents: [VOTER] },
    };

    if (request.method === "PATCH") {
        state.updates.push(path);
    }

    response.writeHead(path in routes ? 200 : 404, { "content-type": "application/json" });
    response.end(JSON.stringify(routes[path] ?? { message: "Not found", code: 404 }));
}

beforeAll(async () => {
    server = createServer(respond);
    await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));

    const settings = {
        APPWRITE_ENDPOINT: `http://127.0.0.1:${(server.address() as AddressInfo).port}`,
        APPWRITE_PROJECT: "project",
        APPWRITE_KEY: "key",
        APPWRITE_DATABASE_ID: "db",
        APPWRITE_COLLECTION_ID: "users",
        REGISTERED_USER_DETAILS: "voters",
        ELECTIONS_COLLECTION_ID: "elections",
        CANDIDATES_COLLECTION_ID: "candidates",
        VOTES_COLLECTION_ID: "votes",
        REGISTERED_USER_ELECTIONS: "enrollments",
        ID_DOCUMENT_BUCKET: "documents",
    };
    Object.entries(settings).forEach(([name, value]) => vi.stubEnv(name, value));

    actions = await import("./voter-actions");
});

afterAll(() => {
    vi.unstubAllEnvs();
    server.close();
});

beforeEach(() => {
    state.updates = [];
});

test.each(["", "stranger", "voter"])("session %j cannot read or approve an election's voters", async (session) => {
    state.session = session;

    expect(await actions.fetchPendingVoters("election1")).toMatchObject({ success: false });
    expect(await actions.updateVoterStatus("election1", "voter", "approved")).toMatchObject({ success: false });
    expect(state.updates).toEqual([]);
});

test("the election's owner can read and approve its voters", async () => {
    state.session = "owner";

    expect(await actions.fetchPendingVoters("election1")).toMatchObject({ success: true, data: [{ name: "Fake Voter" }] });
    expect(await actions.updateVoterStatus("election1", "voter", "approved")).toMatchObject({ success: true });
    expect(state.updates).toEqual(["/databases/db/collections/enrollments/documents/enrollment1"]);
});
