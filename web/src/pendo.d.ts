// Types for the Pendo agent's trackAgent API, used to track Tripwise Assistant conversations.
// Pendo may not be loaded on the page, so `window.pendo` is optional.

type PendoAgentEventType = "prompt" | "agent_response" | "user_reaction";

interface PendoAgentMetadata {
  agentId: string;
  conversationId: string;
  messageId: string;
  content: string;
  modelUsed?: string;
  suggestedPrompt?: boolean;
  toolsUsed?: string[];
  fileUploaded?: boolean;
}

interface Window {
  pendo?: {
    trackAgent?: (eventType: PendoAgentEventType, metadata: PendoAgentMetadata) => void;
  };
}
