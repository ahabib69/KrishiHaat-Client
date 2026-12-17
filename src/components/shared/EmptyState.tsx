import type { LucideIcon } from "lucide-react";

type EmptyStateProps = {
  icon: LucideIcon;
  title: string;
  message: string;
  // Usually a link or a button that helps the visitor out of the empty page
  children?: React.ReactNode;
};

// Shown when a request worked but there is nothing to list
const EmptyState = ({ icon: Icon, title, message, children }: EmptyStateProps) => {
  return (
    <div className="rounded-box border border-dashed border-base-300 bg-base-200/50 px-6 py-12 text-center">
      <Icon className="mx-auto h-10 w-10 text-base-content/50" aria-hidden="true" />
      <h2 className="mt-4 text-xl font-semibold">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-base-content/75">{message}</p>
      {children && <div className="mt-6 flex flex-wrap justify-center gap-3">{children}</div>}
    </div>
  );
};

export default EmptyState;
