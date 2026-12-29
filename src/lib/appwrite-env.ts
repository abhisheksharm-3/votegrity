/**
 * Decides whether this deployment has an Appwrite backend. Without one, the demo is closed.
 */

/**
 * True only when every Appwrite variable in .env.example is set. Server and middleware only.
 */
export function isAppwriteConfigured(): boolean {
    return [
        process.env.APPWRITE_ENDPOINT,
        process.env.APPWRITE_PROJECT,
        process.env.APPWRITE_KEY,
        process.env.APPWRITE_DATABASE_ID,
        process.env.APPWRITE_COLLECTION_ID,
        process.env.REGISTERED_USER_DETAILS,
        process.env.ELECTIONS_COLLECTION_ID,
        process.env.CANDIDATES_COLLECTION_ID,
        process.env.VOTES_COLLECTION_ID,
        process.env.REGISTERED_USER_ELECTIONS,
        process.env.ID_DOCUMENT_BUCKET,
    ].every(Boolean);
}
