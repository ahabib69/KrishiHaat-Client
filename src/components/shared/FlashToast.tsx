"use client";

import { useEffect } from "react";
import { toast } from "sonner";
import { takeFlashMessage } from "@/lib/flash";

// Shows the message that the previous page left behind ("Welcome back, ...", "You have logged out")
const FlashToast = () => {
  useEffect(() => {
    const message = takeFlashMessage();

    if (message) {
      toast.success(message);
    }
  }, []);

  return null;
};

export default FlashToast;
