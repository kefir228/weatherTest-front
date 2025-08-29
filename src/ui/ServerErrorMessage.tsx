import { FetchBaseQueryError } from "@reduxjs/toolkit/query";

import { Button } from "@/ui/Button";

type ServerErrorMessageProps = {
  fetchError: FetchBaseQueryError | undefined;
  onRetry?: () => void;
};

export const ServerErrorMessage = ({ fetchError, onRetry }: ServerErrorMessageProps) => {
  if (!fetchError) return null;

  const status = "status" in fetchError ? Number(fetchError.status) : undefined;

  const message = status
    ? status === 404
      ? "City not found"
      : status >= 500
        ? "Server error. Please try again later."
        : `Error: status ${status}`
    : "Network error. Check your internet connection.";

  return (
    <div className="flex flex-col items-center mt-4 gap-2">
      <div className="text-red-500 text-center">{message}</div>
      {onRetry && <Button title="Retry" className="bg-[#12130F] text-[#F2EDE7] p-2 rounded" onClick={onRetry} />}
    </div>
  );
};
