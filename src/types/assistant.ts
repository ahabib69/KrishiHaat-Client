// A batch the Harvest Assistant talked about. The server reads it from MongoDB,
// so these numbers are the real ones even if the AI's sentence is wrong.
export type AssistantBatch = {
  _id: string;
  title: string;
  cropName: string;
  category: string;
  image: string;
  district: string;
  farmName: string;
  harvestDate: string;
  pricePerKg: number;
  availableKg: number;
  minOrderKg: number;
  deliveryCharge: number;
};

// "data" of POST /api/ai/chat
export type AssistantReply = {
  reply: string;
  batches: AssistantBatch[];
};

export type ChatMessage = {
  // "user" is a question, "model" is an answer of the assistant (the same names Gemini uses)
  role: "user" | "model";
  text: string;
  batches?: AssistantBatch[];
};

// Why a question could not be answered. Each kind has its own notice in the chat.
export type ChatError = {
  kind: "quota" | "unavailable" | "login" | "other";
  message: string;
};
