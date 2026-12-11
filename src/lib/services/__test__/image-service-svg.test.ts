import { describe, expect, it } from "vitest";
import { sanitizeSvgFile } from "../image-service";

describe("sanitizeSvgFile", () => {
    it("strips script vectors and emits standalone-valid XML", () => {
        const dirty = `<?xml version="1.0"?><svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" onload="alert(1)"><script>alert(2)</script><text>a&#160;b &amp; c</text><a xlink:href="javascript:alert(3)"><rect width="1" height="1"/></a><foreignObject><iframe src="x"></iframe></foreignObject></svg>`;
        const clean = sanitizeSvgFile(dirty) ?? "";

        expect(clean).toMatch(/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"/);
        expect(clean).not.toMatch(
            /onload|<script|javascript:|foreignObject|iframe/i
        );
        expect(clean).toContain('<rect width="1" height="1"/>');
        expect(clean).not.toContain("&nbsp;");
        const parsed = new DOMParser().parseFromString(clean, "image/svg+xml");
        expect(parsed.querySelector("parsererror")).toBeNull();
    });

    it("rejects markup without an svg root", () => {
        expect(sanitizeSvgFile("<div>nope</div>")).toBeNull();
    });
});
