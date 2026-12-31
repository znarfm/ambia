import { expect, test, describe, mock, beforeEach, afterEach } from "bun:test";

let lastCleanup: (() => void) | undefined;

// Mock react before importing the hook
void mock.module("react", () => ({
  useEffect: (effect: () => void | (() => void)) => {
    const cleanup = effect();
    if (typeof cleanup === "function") {
      lastCleanup = cleanup;
    }
  },
}));

import { useKeyboardShortcuts } from "../use-keyboard-shortcuts";

interface MockOptions {
  onPlayPause: ReturnType<typeof mock>;
  onPrevSection: ReturnType<typeof mock>;
  onNextSection: ReturnType<typeof mock>;
  onVolUp: ReturnType<typeof mock>;
  onVolDown: ReturnType<typeof mock>;
  onToggleTheme: ReturnType<typeof mock>;
  onOpenTimer: ReturnType<typeof mock>;
  onOpenAbout: ReturnType<typeof mock>;
  onToggleEmotion: ReturnType<typeof mock>;
}

interface MockKeyEvent {
  key: string;
  toLowerCase: () => string;
  preventDefault: () => void;
  target: { tagName?: string };
}

describe("useKeyboardShortcuts", () => {
  let options: MockOptions;
  let capturedHandler: (e: MockKeyEvent) => void;
  let addEventListenerMock: ReturnType<typeof mock>;
  let removeEventListenerMock: ReturnType<typeof mock>;

  const createShortcutTest = (
    key: string,
    callbackName: keyof MockOptions,
    shouldPreventDefault: boolean = false,
  ) => {
    test(`triggers ${callbackName} when "${key}" is pressed`, () => {
      const preventDefault = mock(() => {});
      capturedHandler({
        key,
        toLowerCase: () => key.toLowerCase(),
        preventDefault,
        target: {},
      });
      expect(options[callbackName]).toHaveBeenCalled();
      if (shouldPreventDefault) {
        expect(preventDefault).toHaveBeenCalled();
      } else {
        expect(preventDefault).not.toHaveBeenCalled();
      }
    });
  };

  beforeEach(() => {
    options = {
      onPlayPause: mock(() => {}),
      onPrevSection: mock(() => {}),
      onNextSection: mock(() => {}),
      onVolUp: mock(() => {}),
      onVolDown: mock(() => {}),
      onToggleTheme: mock(() => {}),
      onOpenTimer: mock(() => {}),
      onOpenAbout: mock(() => {}),
      onToggleEmotion: mock(() => {}),
    };

    addEventListenerMock = mock((event: string, handler: (e: MockKeyEvent) => void) => {
      if (event === "keydown") {
        capturedHandler = handler;
      }
    });
    removeEventListenerMock = mock(() => {});

    Reflect.set(globalThis, "window", {
      addEventListener: addEventListenerMock,
      removeEventListener: removeEventListenerMock,
    });
  });

  afterEach(() => {
    Reflect.deleteProperty(globalThis, "window");
    lastCleanup = undefined;
    mock.restore();
  });

  test("registers event listener on mount", () => {
    useKeyboardShortcuts(options);
    expect(addEventListenerMock).toHaveBeenCalledWith("keydown", expect.any(Function));
    expect(capturedHandler).toBeDefined();
  });

  test("unregisters event listener on unmount", () => {
    useKeyboardShortcuts(options);
    lastCleanup?.();
    expect(removeEventListenerMock).toHaveBeenCalledWith("keydown", expect.any(Function));
  });

  describe("shortcut keys", () => {
    beforeEach(() => {
      useKeyboardShortcuts(options);
    });

    createShortcutTest(" ", "onPlayPause", true);
    createShortcutTest("arrowup", "onPrevSection", true);
    createShortcutTest("arrowdown", "onNextSection", true);
    createShortcutTest("arrowleft", "onVolDown", true);
    createShortcutTest("arrowright", "onVolUp", true);
    createShortcutTest("m", "onToggleTheme");
    createShortcutTest("t", "onOpenTimer");
    createShortcutTest("a", "onOpenAbout");
    createShortcutTest("e", "onToggleEmotion");

    test("handles case-insensitive keys", () => {
      capturedHandler({
        key: "M",
        toLowerCase: () => "m",
        preventDefault: mock(() => {}),
        target: {},
      });
      expect(options.onToggleTheme).toHaveBeenCalled();
    });
  });

  test("ignores shortcuts when focus is on input", () => {
    useKeyboardShortcuts(options);

    capturedHandler({
      key: " ",
      toLowerCase: () => " ",
      preventDefault: mock(() => {}),
      target: { tagName: "INPUT" },
    });

    expect(options.onPlayPause).not.toHaveBeenCalled();
  });

  test("ignores shortcuts when focus is on textarea", () => {
    useKeyboardShortcuts(options);

    capturedHandler({
      key: " ",
      toLowerCase: () => " ",
      preventDefault: mock(() => {}),
      target: { tagName: "TEXTAREA" },
    });

    expect(options.onPlayPause).not.toHaveBeenCalled();
  });

  test("handles optional onToggleEmotion correctly", () => {
    const limitedOptions = {
      onPlayPause: mock(() => {}),
      onPrevSection: mock(() => {}),
      onNextSection: mock(() => {}),
      onVolUp: mock(() => {}),
      onVolDown: mock(() => {}),
      onToggleTheme: mock(() => {}),
      onOpenTimer: mock(() => {}),
      onOpenAbout: mock(() => {}),
      // onToggleEmotion omitted
    };
    useKeyboardShortcuts(limitedOptions);

    capturedHandler({
      key: "e",
      toLowerCase: () => "e",
      preventDefault: mock(() => {}),
      target: {},
    });

    // Should not throw
    expect(true).toBe(true);
  });
});
