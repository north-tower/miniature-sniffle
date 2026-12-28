"use client";

import { useRouter } from "next/navigation";
import { useVisualEditingEnvironment } from "next-sanity/hooks";
import { useTransition } from "react";
import { disableDraftMode } from "@/app/actions/disableDraftMode";

export function DisableDraftMode() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const environment = useVisualEditingEnvironment();

  if (
    environment === "presentation-iframe" ||
    environment === "presentation-window"
  ) {
    return null;
  }

  return (
    <button
      type="button"
      className="button button--primary"
      style={{ position: "fixed", bottom: "1rem", right: "1rem", zIndex: 80 }}
      disabled={pending}
      onClick={() =>
        startTransition(async () => {
          await disableDraftMode();
          router.refresh();
        })
      }
    >
      {pending ? "Leaving preview…" : "Exit preview"}
    </button>
  );
}
