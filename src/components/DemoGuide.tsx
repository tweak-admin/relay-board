import React, { useState } from "react";
import { MessageSquare, MessageSquarePlus, Paintbrush, X } from "lucide-react";

const DISMISS_KEY = "tweak-demo-guide-dismissed";

function wasDismissed(): boolean {
  try {
    return sessionStorage.getItem(DISMISS_KEY) === "1";
  } catch {
    return false;
  }
}

/** Tells first-time visitors what this site is and what to do with it. */
export const DemoGuide: React.FC = () => {
  const [open, setOpen] = useState(() => !wasDismissed());
  if (!open) return null;

  const dismiss = () => {
    try {
      sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // Storage can be blocked; the guide then simply returns on reload.
    }
    setOpen(false);
  };

  return (
    <aside
      aria-label="How to use this demo"
      data-tweak-landing-overlay
      className="fixed bottom-24 left-4 z-50 w-[calc(100%-2rem)] max-w-sm sm:bottom-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-2xl"
    >
      <button
        type="button"
        onClick={dismiss}
        aria-label="Close demo guide"
        className="absolute right-3 top-3 rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 hover:text-neutral-900 cursor-pointer"
      >
        <X className="h-4 w-4" />
      </button>
      <p className="flex items-center gap-2 pr-8 text-base font-semibold text-neutral-950">
        <MessageSquarePlus className="h-5 w-5 shrink-0 text-blue-600" aria-hidden="true" />
        Comment, or change it yourself
      </p>
      <p className="mt-2 text-sm leading-relaxed text-gray-600">
        This is a sample site running Tweak, and you are the client. No account needed.
      </p>
      <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-gray-700">
        <li>
          Click the blue icon in the bottom toolbar, then pick{" "}
          <MessageSquarePlus className="inline h-4 w-4 align-text-bottom text-neutral-900" aria-hidden="true" /> comment.
        </li>
        <li>Click any heading, button or image.</li>
        <li>
          Change the background, text colour or size with{" "}
          <Paintbrush className="inline h-4 w-4 align-text-bottom text-neutral-900" aria-hidden="true" /> and the tools
          beside it. You see it on the page straight away.
        </li>
        <li>
          Add a note with{" "}
          <MessageSquare className="inline h-4 w-4 align-text-bottom text-neutral-900" aria-hidden="true" />,
          then press Save. The developer gets the exact change.
        </li>
      </ol>
      <p className="mt-3 text-xs leading-relaxed text-gray-500">
        Everyone trying the demo sees the same comments, so keep private details out.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={dismiss}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 cursor-pointer"
        >
          Got it
        </button>
        <a
          href="https://tweak.page/docs/quick-start"
          className="rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
        >
          Add Tweak to my site
        </a>
      </div>
    </aside>
  );
};
