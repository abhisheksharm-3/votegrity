/**
 * Access checks shared by the election actions. Not a server action file, so the browser cannot call these.
 */

import { Query } from "node-appwrite";
import { createAdminClient } from "./appwrite-client";
import { getLoggedInUser } from "./auth-actions";
import { APPWRITE_CONFIG } from "@/lib/constants";
import type { ApiResponseType, ElectionDocumentType, UserType } from "@/types";

type ElectionAccessType = { user: UserType; election: ElectionDocumentType };

const APPWRITE_ID = /^[a-zA-Z0-9][a-zA-Z0-9._-]{0,35}$/;
const NO_ACCESS = { success: false, error: "Election not found" } as const;

/**
 * Loads an election for the user in the session cookie
 */
async function loadElection(electionId: string): Promise<ApiResponseType<ElectionAccessType>> {
    const user = await getLoggedInUser();
    if (!user) {
        return { success: false, error: "User not authenticated" };
    }

    if (typeof electionId !== "string" || !APPWRITE_ID.test(electionId)) {
        return NO_ACCESS;
    }

    try {
        const { databases } = await createAdminClient();
        const election = await databases.getDocument<ElectionDocumentType>(
            APPWRITE_CONFIG.DATABASE_ID,
            APPWRITE_CONFIG.COLLECTIONS.ELECTIONS,
            electionId
        );
        return { success: true, data: { user, election } };
    } catch (error) {
        console.error("Error loading election:", error);
        return NO_ACCESS;
    }
}

/**
 * Allows only the election's owner. Strangers get the same answer as for a missing election.
 */
export async function requireElectionOwner(electionId: string): Promise<ApiResponseType<ElectionAccessType>> {
    const access = await loadElection(electionId);
    if (!access.success) {
        return access;
    }

    return access.data.election.owner === access.data.user.$id ? access : NO_ACCESS;
}

/**
 * Allows the election's owner and anyone enrolled in it, whatever their approval status
 */
export async function requireElectionParticipant(electionId: string): Promise<ApiResponseType<ElectionAccessType>> {
    const access = await loadElection(electionId);
    if (!access.success || access.data.election.owner === access.data.user.$id) {
        return access;
    }

    try {
        const { databases } = await createAdminClient();
        const enrollments = await databases.listDocuments(
            APPWRITE_CONFIG.DATABASE_ID,
            APPWRITE_CONFIG.COLLECTIONS.USER_ELECTIONS,
            [Query.equal("userID", access.data.user.$id), Query.equal("electionId", electionId), Query.limit(1)]
        );
        return enrollments.documents.length > 0 ? access : NO_ACCESS;
    } catch (error) {
        console.error("Error checking election enrollment:", error);
        return NO_ACCESS;
    }
}
