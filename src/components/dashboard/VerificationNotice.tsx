"use client";

import { BadgeCheck, Clock } from "lucide-react";
import { authClient } from "@/lib/auth-client";

// Tells an operator whether the admin has verified their account yet
const VerificationNotice = () => {
  const { data: session } = authClient.useSession();

  if (!session) {
    return null;
  }

  if (!session.user.isVerified) {
    return (
      <div role="status" className="alert alert-warning">
        <Clock className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span>
          Your account is waiting for admin verification. You can create batches after you are verified.
        </span>
      </div>
    );
  }

  return (
    <div role="status" className="alert alert-success">
      <BadgeCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span>Your farm is verified by the KrishiHaat team.</span>
    </div>
  );
};

export default VerificationNotice;
