"use client";

/**
 * A floating chat bubble that opens the Sunny44 Assistant — a Base44-built app —
 * in a panel above the bottom-right corner of every authenticated page.
 *
 * A plain embed: no viewer-token handshake, so the assistant runs signed out and
 * cannot read the viewer's boards through `/api/sunny`.
 *
 * The frame is created lazily: nothing loads until the bubble is first clicked.
 * After that it stays mounted while hidden, so closing and reopening keeps the
 * conversation.
 *
 * `hidden` lets the shell tuck it away (frame included) while the builder sidebar
 * occupies the right edge, where the bubble would sit on top of the builder's
 * composer. It hides with CSS rather than unmounting, for the same reason.
 */

import { useState } from "react";
import { MessageCircle, X } from "lucide-react";

const ASSISTANT_URL = "https://sunny44-assistant-e6e8d177-s-p49065.preview.velino.org/?embed=1";

export default function AssistantLauncher({ hidden = false }: { hidden?: boolean }) {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  function toggle() {
    setLoaded(true);
    setOpen((value) => !value);
  }

  return (
    <div className={hidden ? "hidden" : undefined}>
      {loaded && (
        <iframe
          title="Sunny44 Assistant"
          src={ASSISTANT_URL}
          className="fixed right-5 bottom-[88px] z-50 rounded-2xl border-0 bg-white shadow-[0_12px_40px_rgba(0,0,0,.25)]"
          style={{
            width: "min(380px, calc(100vw - 40px))",
            height: "min(600px, calc(100vh - 120px))",
            display: open ? "block" : "none",
          }}
        />
      )}
      <button
        type="button"
        aria-label={open ? "Close Sunny44 Assistant" : "Open Sunny44 Assistant"}
        aria-expanded={open}
        onClick={toggle}
        className="fixed right-5 bottom-5 z-50 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border-0 bg-stone-900 text-white shadow-[0_8px_24px_rgba(0,0,0,.2)] transition-transform hover:scale-105"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
}
