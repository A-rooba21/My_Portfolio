import { afterEach, beforeEach, describe, expect, it } from "vitest";
import markup from "../portfolio/index.html?raw";
import script from "../portfolio/script.js?raw";

describe("Portfolio navigation", () => {
  beforeEach(() => {
    document.body.innerHTML = markup.split("<body>")[1]?.split('<script src="script.js"></script>')[0] ?? "";
    new Function(script)();
  });
  afterEach(() => {
    document.dispatchEvent(new Event("portfolio:cleanup"));
    document.body.innerHTML = "";
  });

  it("announces whether the mobile menu is open or closed", () => {
    const toggle = document.querySelector<HTMLButtonElement>(".menu-toggle");
    expect(toggle).not.toBeNull();
    toggle?.click();
    expect(toggle?.getAttribute("aria-expanded")).toBe("true");
    toggle?.click();
    expect(toggle?.getAttribute("aria-expanded")).toBe("false");
  });

  it("closes with Escape and returns keyboard focus to the toggle", () => {
    const toggle = document.querySelector<HTMLButtonElement>(".menu-toggle");
    toggle?.click();
    document.querySelector(".portfolio-site")?.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    expect(toggle?.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(toggle);
  });

  it("closes after navigation and moves focus to the chosen section", () => {
    const toggle = document.querySelector<HTMLButtonElement>(".menu-toggle");
    toggle?.click();
    document.querySelector<HTMLAnchorElement>('#main-navigation a[href="#education"]')?.click();
    expect(toggle?.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement?.id).toBe("education");
  });

  it.each(["home", "about", "education", "skills", "projects", "contact"])("navigates to the existing %s section and closes the menu", (sectionId) => {
    const toggle = document.querySelector<HTMLButtonElement>(".menu-toggle");
    const link = document.querySelector<HTMLAnchorElement>(`#main-navigation a[href="#${sectionId}"]`);
    const section = document.getElementById(sectionId);
    expect(section).not.toBeNull();
    expect(link).not.toBeNull();
    toggle?.click();
    link?.click();
    expect(toggle?.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(section);
  });
});