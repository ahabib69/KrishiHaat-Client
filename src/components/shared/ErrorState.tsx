import { CircleAlert, RefreshCw } from "lucide-react";

type ErrorStateProps = {
  title?: string;
  message: string;
  onRetry: () => void;
};

// Shown when a request failed. The button sends the same request again.
const ErrorState = ({ title = "We could not load this", message, onRetry }: ErrorStateProps) => {
  return (
    <div role="alert" className="rounded-box border border-error/30 bg-error/5 px-6 py-12 text-center">
      <CircleAlert className="mx-auto h-10 w-10 text-error" aria-hidden="true" />
      <h2 className="mt-4 text-xl font-semibold">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-base-content/75">{message}</p>
      <button type="button" onClick={onRetry} className="btn btn-primary mt-6">
        <RefreshCw className="h-4 w-4" aria-hidden="true" />
        Try again
      </button>
    </div>
  );
};

export default ErrorState;
