"use client";

import { useId, useRef, useState, type ReactNode } from "react";

export function EventTicketCheckout({
  name,
  ticketId,
  eventId,
  lumaUrl,
  actionClassName,
  hintClassName,
  ariaLabel,
  tabIndex,
  children,
}: {
  name: string;
  ticketId: string;
  eventId: string;
  lumaUrl: string;
  actionClassName: string;
  hintClassName?: string;
  ariaLabel: string;
  tabIndex?: number;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const embed = new URL(`/embed/event/${eventId}/simple`, "https://luma.com");
  embed.searchParams.set("tt", ticketId);

  function showCheckout() {
    if (!dialog.current || dialog.current.open) return;
    dialog.current.showModal();
    setOpen(true);
  }

  function onClose() {
    setOpen(false);
    opener.current?.focus();
  }

  return (
    <>
      <button
        ref={opener}
        type="button"
        aria-haspopup="dialog"
        onClick={showCheckout}
        className={actionClassName}
        aria-label={ariaLabel}
        tabIndex={tabIndex}
      >
        {children}
      </button>
      {hintClassName && <p className={hintClassName}>Secure checkout opens here.</p>}
      <noscript><a href={lumaUrl}>Open checkout on Luma</a></noscript>
      <dialog
        ref={dialog}
        onClose={onClose}
        aria-labelledby={titleId}
        className="m-auto max-h-[92dvh] w-[95vw] max-w-xl overflow-y-auto rounded-xl border border-[#10261f]/20 bg-[#fbf7ee] p-0 text-[#10261f] backdrop:bg-[#060f1a]/75"
      >
        <header className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-[#10261f]/15 bg-[#fbf7ee] px-4 py-2">
          <h3 id={titleId} className="text-base font-bold">{name}</h3>
          <form method="dialog">
            <button type="submit" autoFocus className="min-h-11 rounded-md px-3 text-sm font-semibold underline">Close</button>
          </form>
        </header>
        {open && (
          <iframe
            src={embed.toString()}
            title={`Secure Luma checkout for ${name}`}
            allow="payment"
            className="block h-[min(74dvh,650px)] w-full border-0 bg-white"
          />
        )}
        <p className="px-4 py-3 text-sm">
          Checkout not loading or prefer Apple Pay? <a href={lumaUrl} className="font-semibold underline">Open directly on Luma</a>.
        </p>
      </dialog>
    </>
  );
}
