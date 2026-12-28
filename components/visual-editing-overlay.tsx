import { draftMode } from "next/headers";
import { VisualEditing } from "next-sanity/visual-editing";
import { DisableDraftMode } from "@/components/disable-draft-mode";

export async function VisualEditingOverlay() {
  if (!(await draftMode()).isEnabled) return null;

  return (
    <>
      <VisualEditing />
      <DisableDraftMode />
    </>
  );
}
