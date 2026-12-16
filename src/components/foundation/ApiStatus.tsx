"use client";

import { useEffect, useState } from "react";

type Status = "checking" | "connected" | "offline";

const statusStyles: Record<Status, { label: string; badge: string }> = {
  checking: { label: "Checking API...", badge: "badge-ghost" },
  connected: { label: "API and database connected", badge: "badge-success" },
  offline: { label: "API is not reachable", badge: "badge-error" },
};

// Calls the Express health route through the Next.js /api proxy
const ApiStatus = () => {
  const [status, setStatus] = useState<Status>("checking");

  useEffect(() => {
    fetch("/api/health")
      .then((res) => setStatus(res.ok ? "connected" : "offline"))
      .catch(() => setStatus("offline"));
  }, []);

  const { label, badge } = statusStyles[status];

  return (
    <span className={`badge ${badge} gap-2 py-3 font-medium`} role="status">
      <span className="h-2 w-2 rounded-full bg-current" aria-hidden="true" />
      {label}
    </span>
  );
};

export default ApiStatus;
