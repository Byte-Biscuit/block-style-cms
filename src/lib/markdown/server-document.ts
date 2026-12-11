import { getSharedServerDocument } from "@/lib/server-dom";

/** One process-wide JSDOM document. 0.57 throws if editors/Mermaid bind different documents. */
export function serverBlockNoteDocument(): Document {
    return getSharedServerDocument();
}
