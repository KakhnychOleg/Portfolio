import { describe, expect, it } from "vitest";
import { type Command, normalize, scoreCommand, searchCommands } from "./command-search";

const commands: Command[] = [
  { id: "home", group: "Pages", label: "Home", href: "/" },
  { id: "work", group: "Pages", label: "Work", href: "/work" },
  { id: "solodesk", group: "Projects", label: "SoloDesk", href: "/work/solodesk" },
  {
    id: "react",
    group: "Expertise",
    label: "React & Next.js apps",
    href: "/expertise/react-nextjs-apps",
  },
  {
    id: "cv",
    group: "Actions",
    label: "Download CV",
    keywords: ["resume", "pdf"],
    href: "/cv.pdf",
    download: true,
  },
  {
    id: "email",
    group: "Actions",
    label: "Copy email",
    keywords: ["contact", "mail"],
    action: "copy-email",
  },
];

const ids = (list: Command[]) => list.map((c) => c.id);

describe("normalize", () => {
  it("ignores case, accents and surrounding spaces", () => {
    expect(normalize("  Résumé ")).toBe("resume");
  });
});

describe("searchCommands", () => {
  it("returns everything in the original order for an empty query", () => {
    expect(ids(searchCommands(commands, "  "))).toEqual(ids(commands));
  });

  it("ranks a label that starts with the query first", () => {
    expect(ids(searchCommands(commands, "so"))[0]).toBe("solodesk");
  });

  it("matches word starts inside a label", () => {
    expect(ids(searchCommands(commands, "next"))).toEqual(["react"]);
  });

  it("finds commands by keywords and by group", () => {
    expect(ids(searchCommands(commands, "resume"))).toEqual(["cv"]);
    expect(ids(searchCommands(commands, "projects"))).toEqual(["solodesk"]);
  });

  it("requires every word of the query to match", () => {
    expect(ids(searchCommands(commands, "copy email"))).toEqual(["email"]);
    expect(searchCommands(commands, "copy react")).toEqual([]);
  });

  it("prefers label matches over keyword matches", () => {
    const list: Command[] = [
      { id: "kw", group: "A", label: "Telegram", keywords: ["contact"] },
      { id: "label", group: "A", label: "Contact" },
    ];
    expect(ids(searchCommands(list, "contact"))).toEqual(["label", "kw"]);
  });

  it("scores a non-match as zero", () => {
    expect(scoreCommand(commands[0], "zzz")).toBe(0);
  });
});
