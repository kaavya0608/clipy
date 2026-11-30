import { describe, expect, it } from "vitest";
import { resolveViewerShortcut } from "../src/lib/viewerShortcuts";

describe("resolveViewerShortcut on layouts that type [ ] ? with AltGr or Option", () => {
  // Windows reports AltGr as Ctrl+Alt; the Mac's Option is altKey.
  it.each([
    ["[", -1, { ctrlKey: true, altKey: true }],
    ["]", 1, { ctrlKey: true, altKey: true }],
    ["[", -1, { altKey: true }],
    ["]", 1, { altKey: true }],
  ] as const)("steps through moments on %s typed with %o", (key, direction, mods) => {
    expect(resolveViewerShortcut({ key, ...mods }, { helpOpen: false })).toEqual({ type: "seekMoment", direction });
  });

  it("still leaves Ctrl+[ and Cmd+[ alone", () => {
    expect(resolveViewerShortcut({ key: "[", ctrlKey: true }, { helpOpen: false })).toBeNull();
    expect(resolveViewerShortcut({ key: "[", metaKey: true }, { helpOpen: false })).toBeNull();
  });

  it("still leaves Alt+Arrow alone", () => {
    expect(resolveViewerShortcut({ key: "ArrowLeft", altKey: true }, { helpOpen: false })).toBeNull();
  });
});