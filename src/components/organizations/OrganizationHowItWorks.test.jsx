import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import OrganizationHowItWorks from "./OrganizationHowItWorks";

// The inactive slides are aria-hidden while the carousel is not scrolled.
// Include hidden slides so the test can verify the complete sequence.
const renderSection = () =>
  render(
    <MemoryRouter>
      <OrganizationHowItWorks />
    </MemoryRouter>,
  );

describe("OrganizationHowItWorks", () => {
  it("keeps the id the footer's /#how-it-works link scrolls to", () => {
    renderSection();
    expect(document.getElementById("how-it-works")).not.toBeNull();
  });

  it("renders the reference header copy", () => {
    renderSection();
    expect(screen.getByText("How We Work")).toBeTruthy();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "From setup to collecting dues. All in one place.",
      }),
    ).toBeTruthy();
    expect(
      screen.getByText(
        "Set up your community, link member payment methods, and let Glass handle the rest.",
      ),
    ).toBeTruthy();
  });

  it("renders all four steps, in order, with their titles", () => {
    renderSection();
    const steps = Array.from(document.querySelectorAll(".hiw-scene"));
    expect(steps).toHaveLength(4);
    expect(steps.map((step) => step.getAttribute("aria-label"))).toEqual([
      "1 of 4",
      "2 of 4",
      "3 of 4",
      "4 of 4",
    ]);

    // Each title line is its own block element, so textContent has no
    // separator between them — assert the exact concatenation.
    const titles = [
      "Create your Community andget started!",
      "Add Your Members",
      "Create Your Payment Plan",
      "Launch YourCommunity",
    ];
    steps.forEach((step, i) => {
      expect(step.querySelector("h3")?.textContent).toBe(titles[i]);
    });
  });

  it("loads the four screenshots and four icons from /hiw", () => {
    renderSection();
    const steps = Array.from(document.querySelectorAll(".hiw-scene"));
    steps.forEach((step, i) => {
      // The icon is aria-hidden, so it is out of the accessibility tree and
      // getAllByRole("img") would (correctly) skip it — query the DOM for
      // both instead.
      const icon = step.querySelector(".hiw-ico img");
      const screenshot = step.querySelector(".hiw-screen img");
      expect(icon?.getAttribute("src")).toBe(`/hiw/icon-${i + 1}.svg`);
      expect(icon?.getAttribute("alt")).toBe("");
      expect(screenshot?.getAttribute("src")).toBe(`/hiw/step-${i + 1}.webp`);
      expect((screenshot?.getAttribute("alt") ?? "").length).toBeGreaterThan(0);
    });
  });

  it("keeps the Join Glass CTA", () => {
    renderSection();
    expect(screen.getByRole("button", { name: /Join Glass/ })).toBeTruthy();
  });
});
