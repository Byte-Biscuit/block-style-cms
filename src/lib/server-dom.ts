import { JSDOM } from "jsdom";

const SHARED_DOM_KEY = Symbol.for("block-style-cms.sharedServerJsdom");

type GlobalWithSharedDom = typeof globalThis & {
    [SHARED_DOM_KEY]?: JSDOM;
};

/**
 * Returns a process-wide JSDOM window shared by BlockNote and Mermaid on the server.
 * BlockNote 0.57 throws if `globalThis.window` / `globalThis.document` differ from
 * the document bound to `ServerBlockNoteEditor`, so all server DOM consumers must
 * share one consistent instance stored on `globalThis`.
 */
export function getSharedServerWindow(): Window & typeof globalThis {
    const hasWindow = typeof globalThis.window !== "undefined";
    const hasDocument = typeof globalThis.document !== "undefined";

    if (hasWindow && hasDocument) {
        if (globalThis.document.defaultView !== globalThis.window) {
            throw new Error(
                "Conflicting DOM globals: globalThis.document.defaultView does not match globalThis.window."
            );
        }
        return globalThis.window;
    }

    if (hasWindow || hasDocument) {
        throw new Error(
            "Partial DOM globals detected: expected both globalThis.window and globalThis.document to be defined together or both undefined."
        );
    }

    const globalRef = globalThis as GlobalWithSharedDom;
    if (!globalRef[SHARED_DOM_KEY]) {
        globalRef[SHARED_DOM_KEY] = new JSDOM(
            "<!DOCTYPE html><html><body></body></html>",
            { pretendToBeVisual: true }
        );
    }

    const domWindow = globalRef[SHARED_DOM_KEY].window;
    Object.defineProperty(globalThis, "window", {
        value: domWindow,
        configurable: true,
        writable: true,
        enumerable: true,
    });
    Object.defineProperty(globalThis, "document", {
        value: domWindow.document,
        configurable: true,
        writable: true,
        enumerable: true,
    });

    return domWindow;
}

/**
 * Returns the process-wide JSDOM `Document` bound to `globalThis`.
 */
export function getSharedServerDocument(): Document {
    return getSharedServerWindow().document;
}
