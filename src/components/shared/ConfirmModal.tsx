"use client";

import { useEffect, useId, useRef } from "react";
import { useLanguage } from "@/hooks/useLanguage";

type ConfirmModalProps = {
  isOpen: boolean;
  title: string;
  // What will happen, in one or two sentences
  children: React.ReactNode;
  confirmLabel: string;
  // Red confirm button, for an action that cannot be undone
  isDanger?: boolean;
  // The request is on its way: both buttons wait
  isBusy?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

// Asks "are you sure?" before a delete or another action that cannot be undone.
// It is a native <dialog>, so the browser keeps the keyboard focus inside it and Escape closes it.
// Used instead of window.confirm everywhere in the dashboards.
const ConfirmModal = ({
  isOpen,
  title,
  children,
  confirmLabel,
  isDanger = false,
  isBusy = false,
  onConfirm,
  onCancel,
}: ConfirmModalProps) => {
  const { t } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    if (isOpen && !dialog.open) {
      dialog.showModal();
    }

    if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      className="modal modal-bottom sm:modal-middle"
      aria-labelledby={titleId}
      onCancel={(event) => {
        // Escape: the page decides when the dialog closes, so it never closes in the middle of a request
        event.preventDefault();
        if (!isBusy) onCancel();
      }}
    >
      <div className="modal-box">
        <h2 id={titleId} className="text-xl font-semibold">
          {title}
        </h2>
        <div className="mt-3 text-base-content/80">{children}</div>
        <div className="modal-action">
          {/* Cancel comes first, so it has the focus when the dialog opens */}
          <button type="button" onClick={onCancel} disabled={isBusy} className="btn btn-ghost">
            {t.common.cancel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isBusy}
            className={`btn ${isDanger ? "btn-error" : "btn-primary"}`}
          >
            {isBusy && <span className="loading loading-spinner loading-sm" aria-hidden="true" />}
            {confirmLabel}
          </button>
        </div>
      </div>

      {/* A click outside the box cancels too */}
      <div className="modal-backdrop">
        <button type="button" tabIndex={-1} aria-hidden="true" onClick={() => !isBusy && onCancel()}>
          {t.common.close}
        </button>
      </div>
    </dialog>
  );
};

export default ConfirmModal;
