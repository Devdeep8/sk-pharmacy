import { describe, expect, it } from "vitest";
import { isSet, normaliseNumber, telHref, waHref } from "./shop";

describe("isSet", () => {
  it("marks the shipped placeholders as unset", () => {
    expect(isSet("Your shop address")).toBe(false);
    expect(isSet("your locality")).toBe(false);
    expect(isSet("your timings")).toBe(false);
    expect(isSet("your number")).toBe(false);
    expect(isSet("  ")).toBe(false);
  });

  it("marks real pasted values as set", () => {
    expect(isSet("Panchkoshi Rd, Keshav Vihar Colony, Varanasi 221002")).toBe(
      true,
    );
    expect(isSet("9:30 am – 9:00 pm")).toBe(true);
  });
});

describe("normaliseNumber", () => {
  it("keeps a bare 10-digit number", () => {
    expect(normaliseNumber("7784875577")).toBe("7784875577");
  });

  it("strips spaces, dashes and a leading +91", () => {
    expect(normaliseNumber("+91 98765 43210")).toBe("9876543210");
    expect(normaliseNumber("912-016-8580")).toBe("9120168580");
  });

  it("leaves placeholder text with no digits", () => {
    expect(normaliseNumber("your number")).toBe("");
  });
});

describe("telHref", () => {
  it("builds a tel link with the country code", () => {
    expect(telHref("7784875577")).toBe("tel:+917784875577");
  });
});

describe("waHref", () => {
  it("builds a wa.me link with an encoded message", () => {
    expect(waHref("Hello, do you have this in stock?", "7784875577")).toBe(
      "https://wa.me/917784875577?text=" +
        encodeURIComponent("Hello, do you have this in stock?"),
    );
  });

  it("normalises the number before building the link", () => {
    const href = waHref("Hello", "+91 9120168580");
    expect(href.startsWith("https://wa.me/919120168580?text=")).toBe(true);
  });
});
