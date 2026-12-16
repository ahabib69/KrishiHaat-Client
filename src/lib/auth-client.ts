import { inferAdditionalFields } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";

// BetterAuth lives in the Express server. The browser reaches it at /api/auth/*
// through the Next.js proxy (see next.config.ts), so no base URL is needed here.
export const authClient = createAuthClient({
  plugins: [
    // Tells TypeScript about the extra fields our users have
    inferAdditionalFields({
      user: {
        role: { type: "string" },
        phone: { type: "string", required: false },
        district: { type: "string", required: false },
        address: { type: "string", required: false },
        farmName: { type: "string", required: false },
        isVerified: { type: "boolean", input: false },
      },
    }),
  ],
});
