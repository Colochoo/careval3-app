// A reusable "Delete" button for the admin lists. It pops up a confirm dialog
// first, then calls whichever delete action was passed in. Client component
// because it uses a browser dialog and tracks its own loading/error state.
"use client";

import { useState } from "react";

type DeleteActionResult = { success: boolean; error?: string };

export function ConfirmDeleteButton({
  id, // which record to delete
  confirmLabel, // the "Are you sure?" message
  deleteAction, // the Server Action that actually deletes it
}: {
  id: string;
  confirmLabel: string;
  deleteAction: (id: string) => Promise<DeleteActionResult>;
}) {
  const [isPending, setIsPending] = useState(false); // true while deleting
  const [error, setError] = useState<string | null>(null);

  async function handleClick() {
    // Browser confirm popup — if they hit Cancel, stop here.
    if (!confirm(confirmLabel)) {
      return;
    }
    setError(null);
    setIsPending(true);
    const result = await deleteAction(id);
    setIsPending(false);
    // Show a message if the delete failed (e.g. not signed in anymore).
    if (!result.success) {
      setError(result.error ?? "Could not delete. Please try again.");
    }
  }

  return (
    <div className="flex flex-col items-start gap-1">
      <button
        type="button"
        onClick={handleClick}
        disabled={isPending}
        className="text-sm text-club-orange-dark underline disabled:opacity-60"
      >
        {isPending ? "Deleting..." : "Delete"}
      </button>
      {error && (
        <p role="alert" className="text-sm text-club-orange-dark">
          {error}
        </p>
      )}
    </div>
  );
}
