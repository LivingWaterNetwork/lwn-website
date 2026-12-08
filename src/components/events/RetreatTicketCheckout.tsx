"use client";

import { useId, useRef, useState } from "react";

export function RetreatTicketCheckout({
  name,
  ticketId,
  eventId,
  lumaUrl,
  featured,
}: {
  name: string;
  ticketId: string;
  eventId: string;
  lumaUrl: string;
  featured: boolean;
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
    <div className="mt-auto pt-5">
      <button
        ref={opener}
        type="button"
        aria-haspopup="dialog"
        onClick={showCheckout}
        className={`min-h-12 w-full rounded-md px-5 py-3 text-base font-bold transition ${featured ? "bg-[#f2a65a] text-[#2a1608] hover:bg-[#f8bb7d]" : "bg-[#10261f] text-[#fbf7ee] hover:bg-[#234838]"}`}
        aria-label={`Request ${name}`}
      >
        Request this package <span aria-hidden="true">→</span>
      </button>
      <p className={`mt-2 text-center text-xs ${featured ? "text-[#fbf7ee]/85" : "text-[#2f4a3f]"}`}>Opens Luma checkout on this page.</p>
      <noscript><a href={lumaUrl}>Open checkout on Luma</a></noscript>
      <dialog
        ref={dialog}
        onClose={onClose}
        aria-labelledby={titleId}
        className="m-auto w-[95vw] max-w-xl overflow-y-auto rounded-xl border border-[#10261f]/20 bg-[#fbf7ee] p-0 text-[#10261f] backdrop:bg-[#060f1a]/75"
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
            className="block h-[min(64dvh,590px)] w-full border-0 bg-white"
          />
        )}
        <p className="px-4 py-3 text-sm">
          Need Apple Pay? <a href={lumaUrl} className="font-semibold underline">Open directly on Luma</a>.
        </p>
      </dialog>
    </div>
  );
}
