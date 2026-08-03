import { api } from "./apiinstance";

const Aichatbot = {
  /**
   * Sends conversation history to the AI chatbot.
   * Only user/assistant roles with string content are forwarded.
   */
  sendMessage: async (messages) => {
    const safeMessages = (Array.isArray(messages) ? messages : [])
      .filter(
        (m) =>
          m &&
          (m.role === "user" || m.role === "assistant") &&
          typeof m.content === "string" &&
          m.content.trim()
      )
      .map((m) => ({ role: m.role, content: m.content }));

    const response = await api.post("/ai", { messages: safeMessages });
    return response.data;
  },
};

export default Aichatbot;