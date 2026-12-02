import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { works } from "@/content/works";
import { getContent } from "@/i18n/content";
import { casePages, casesLabels } from "@/i18n/sections";
import { liveWorks, pickCases } from "@/lib/works";
import { Cases } from "./Cases";

describe("Cases", () => {
  const setup = () =>
    render(
      <Cases
        cases={pickCases(works)}
        archive={liveWorks(works)}
        pages={casePages(getContent("en"), works)}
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

  it("links every case to its page and to the live site", () => {
    setup();
    const first = screen.getAllByRole("article")[0];
    expect(within(first).getByRole("link", { name: /Project details SoloDesk/ })).toHaveAttribute(
      "href",
      "/work/solodesk",
    );
    expect(within(first).getByRole("link", { name: /Visit site SoloDesk/ })).toHaveAttribute(
      "href",
      "https://solodesk.ch/en-ch",
    );
  });
});

describe("Cases in Ukrainian", () => {
  it("renders localized filters and buttons", () => {
    render(
      <Cases
        cases={pickCases(works)}
        archive={liveWorks(works)}
        pages={casePages(getContent("uk"), works)}
        t={casesLabels(getContent("uk"))}
      />,
    );
    expect(screen.getByRole("button", { name: getContent("uk").t.ui.all })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /Деталі проєкту/ })[0]).toHaveAttribute(
      "href",
      "/ua/work/solodesk",
    );
  });
});
