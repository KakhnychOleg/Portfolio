import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { works } from "@/content/works";
import { getContent } from "@/i18n/content";
import { casesLabels } from "@/i18n/sections";
import { liveWorks, pickCases } from "@/lib/works";
import { Cases } from "./Cases";

describe("Cases", () => {
  const setup = () =>
    render(
      <Cases
        cases={pickCases(works)}
        archive={liveWorks(works)}
        t={casesLabels(getContent("en"))}
      />,
    );

  it("filters case studies by category", async () => {
    setup();
    expect(screen.getAllByRole("article")).toHaveLength(6);
    await userEvent.click(screen.getByRole("button", { name: "SaaS" }));
    expect(screen.getAllByRole("article")).toHaveLength(2);
    expect(screen.getByRole("button", { name: "SaaS" })).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(screen.getByRole("button", { name: "All" }));
    expect(screen.getAllByRole("article")).toHaveLength(6);
  });

  it("opens all projects with 12 rows, then adds 6 per click", async () => {
    setup();
    const toggle = screen.getByRole("button", { name: /all projects/i });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    const list = document.getElementById("archive")!;
    expect(within(list).getAllByRole("listitem")).toHaveLength(12);
    await userEvent.click(screen.getByRole("button", { name: "Show 6 more (9 left)" }));
    expect(within(list).getAllByRole("listitem")).toHaveLength(18);
    await userEvent.click(screen.getByRole("button", { name: "Show 3 more (3 left)" }));
    expect(within(list).getAllByRole("listitem")).toHaveLength(21);
    expect(screen.queryByRole("button", { name: /more/ })).toBeNull();
  });
});

describe("Cases in Ukrainian", () => {
  it("renders localized filters and buttons", () => {
    render(
      <Cases
        cases={pickCases(works)}
        archive={liveWorks(works)}
        t={casesLabels(getContent("uk"))}
      />,
    );
    expect(screen.getByRole("button", { name: getContent("uk").t.ui.all })).toBeInTheDocument();
  });
});
