//implementation Details
const conversationHistory = new Map<string, string>();

export const conversationRepository = {
    getLastResponseId,
    setLastResponseId,
};

function getLastResponseId(conversationId: string): string | undefined {
    return conversationHistory.get(conversationId);
}
function setLastResponseId(conversationId: string, responseId: string): void {
    conversationHistory.set(conversationId, responseId);
}
