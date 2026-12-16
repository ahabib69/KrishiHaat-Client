import type { ChatMessage } from "@/types/assistant";

// The chat with the Harvest Assistant is kept in sessionStorage: it survives a page reload
// and is gone when the tab is closed. The server stores no chat history.

const STORAGE_KEY = "krishihaat-assistant-chat";

type SavedChat = {
  email: string;
  messages: ChatMessage[];
};

export const loadChat = (email: string): ChatMessage[] => {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "null") as SavedChat | null;

    // A chat saved by another account in this tab is never shown
    if (saved?.email === email && Array.isArray(saved.messages)) {
      return saved.messages;
    }
  } catch {
    // Storage is blocked or the saved text is broken: start with an empty chat
  }

  return [];
};

export const saveChat = (email: string, messages: ChatMessage[]) => {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ email, messages }));
  } catch {
    // Storage is full or blocked: the chat still works, it just will not survive a reload
  }
};

// Called by "Clear chat" and on logout
export const clearSavedChat = () => {
  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nothing was saved
  }
};
