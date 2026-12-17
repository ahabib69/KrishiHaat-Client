// Text of the Harvest Assistant page, chat and live batch cards

export const assistant = {
  heading: {
    eyebrow: "AI helper",
    title: "Harvest Assistant",
    text: "Farming advice and answers about the harvest batches you can pre-order, in one chat.",
  },
  bubble: {
    youAsked: "You asked:",
    answered: "Harvest Assistant answered:",
  },
  notice: {
    quota: "The assistant needs a short break",
    unavailable: "The assistant is not available",
    login: "Please log in again",
    other: "That question was not answered",
    logIn: "Log in",
    tryAgain: "Try again",
  },
  welcome: {
    questions: [
      "What can I pre-order right now?",
      "Which batch has the nearest harvest date?",
      "Which vegetables grow well in winter in Bangladesh?",
      "এখন কোন কোন ফসল প্রি-অর্ডার করা যাচ্ছে?",
    ],
    hello: (firstName: string) => `Hello, ${firstName}`,
    text: "Ask me about growing a crop, the right season, or the harvest batches that are open on KrishiHaat today. You can write in English or Bangla.",
  },
  chat: {
    connectionError: "Could not reach KrishiHaat. Please check your internet connection.",
    expiredLogin: "Your login has expired. Log in again to keep chatting.",
    shortQuestion: "That question could not be sent. Please make it shorter and try again.",
    cleared: "Chat cleared",
    label: "Chat with the Harvest Assistant",
    title: "Harvest Assistant",
    liveHint: "Reads today's open batches before every answer",
    clear: "Clear chat",
    messages: "Messages",
    writing: "The Harvest Assistant is writing an answer...",
    question: "Your question",
    placeholder: "Ask about a crop, a season or a batch...",
    send: "Send question",
    keyboard: "Enter to send, Shift + Enter for a new line",
    note: 'The assistant is an AI and can make mistakes. Cards marked "Live from KrishiHaat" show the price, stock and harvest date saved on KrishiHaat.',
  },
  batchCard: {
    price: "Price",
    perKg: "per kg",
    inStock: "In stock",
    soldOut: "Sold out",
    harvestDate: "Harvest date",
    minOrder: "Minimum order",
    delivery: "Delivery",
    live: "Live from KrishiHaat",
    kg: "kg",
  },
};
