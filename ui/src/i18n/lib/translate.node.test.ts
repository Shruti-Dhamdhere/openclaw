import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

describe("translate i18n module in node mode", () => {
  const originalLocalStorage = globalThis.localStorage;
  const originalNavigator = globalThis.navigator;

  beforeEach(() => {
    vi.resetModules();

    try {
      Object.defineProperty(globalThis, "localStorage", {
        value: {},
        configurable: true,
        writable: true,
      });
    } catch {}

    try {
      Object.defineProperty(globalThis, "navigator", {
        value: undefined,
        configurable: true,
        writable: true,
      });
    } catch {}
  });

  afterEach(() => {
    try {
      Object.defineProperty(globalThis, "localStorage", {
        value: originalLocalStorage,
        configurable: true,
        writable: true,
      });
    } catch {}

    try {
      Object.defineProperty(globalThis, "navigator", {
        value: originalNavigator,
        configurable: true,
        writable: true,
      });
    } catch {}
  });

  it("imports safely when localStorage is missing browser methods", async () => {
    await expect(import("./translate.ts")).resolves.toBeDefined();
  });
});
