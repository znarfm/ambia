import { expect, test, describe } from "bun:test";
import { safeJsonLd } from "../safe-json";

describe("safeJsonLd", () => {
  test("should stringify a simple object", () => {
    const data = { name: "Ambia", version: "0.1.0" };
    expect(safeJsonLd(data)).toBe('{"name":"Ambia","version":"0.1.0"}');
  });

  test("should escape < characters", () => {
    const data = { script: "</script><script>alert(1)</script>" };
    const result = safeJsonLd(data);
    expect(result).not.toContain("<");
    expect(result).toContain(String.raw`\u003c`);
    expect(result).toBe(
      String.raw`{"script":"\u003c/script\u003e\u003cscript\u003ealert(1)\u003c/script\u003e"}`,
    );
  });

  test("should escape > characters", () => {
    const data = { tag: ">>" };
    const result = safeJsonLd(data);
    expect(result).not.toContain(">");
    expect(result).toContain(String.raw`\u003e`);
    expect(result).toBe(String.raw`{"tag":"\u003e\u003e"}`);
  });

  test("should escape & characters", () => {
    const data = { text: "Me & You" };
    const result = safeJsonLd(data);
    expect(result).not.toContain("&");
    expect(result).toContain(String.raw`\u0026`);
    expect(result).toBe(String.raw`{"text":"Me \u0026 You"}`);
  });

  test("should handle nested objects", () => {
    const data = { outer: { inner: "<script>" } };
    expect(safeJsonLd(data)).toBe(String.raw`{"outer":{"inner":"\u003cscript\u003e"}}`);
  });
});
