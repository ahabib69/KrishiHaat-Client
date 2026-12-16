"use client";

import { CircleCheck, TriangleAlert } from "lucide-react";
import { toast } from "sonner";

// Shows the toast style that replaces browser alert() everywhere in the app
const ToastDemo = () => {
  return (
    <div className="flex flex-wrap gap-3">
      <button
        type="button"
        className="btn btn-primary"
        onClick={() => toast.success("Order placed successfully")}
      >
        <CircleCheck className="h-4 w-4" aria-hidden="true" />
        Success toast
      </button>
      <button
        type="button"
        className="btn btn-outline btn-error"
        onClick={() => toast.error("Only 12 kg left in this batch")}
      >
        <TriangleAlert className="h-4 w-4" aria-hidden="true" />
        Error toast
      </button>
    </div>
  );
};

export default ToastDemo;
