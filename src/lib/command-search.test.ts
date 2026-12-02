import { describe, expect, it } from "vitest";
import {
  type Command,
  allowedTypos,
  editDistance,
  fuzzyMatch,
  normalize,
  scoreCommand,
  searchCommands,
} from "./command-search";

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

describe("editDistance", () => {
  it.each([
    ["react", "react", 0],
    ["soldesk", "solodesk", 1], // missing letter
    ["solodeskk", "solodesk", 1], // extra letter
    ["reakt", "react", 1], // wrong letter
    ["raect", "react", 1], // two neighbours swapped
    ["", "abc", 3],
  ])("%s → %s is %i", (a, b, expected) => {
    expect(editDistance(a, b)).toBe(expected);
  });
});

describe("fuzzy search", () => {
  it("tolerates typos in project and skill names", () => {
    expect(ids(searchCommands(commands, "soldesk"))).toEqual(["solodesk"]);
    expect(ids(searchCommands(commands, "raect"))).toEqual(["react"]);
    expect(ids(searchCommands(commands, "downlod"))).toEqual(["cv"]);
  });

  it("matches a misspelled keyword", () => {
    expect(ids(searchCommands(commands, "resme"))).toEqual(["cv"]);
  });

  it("allows no typos in short words and more in long ones", () => {
    expect(allowedTypos(3)).toBe(0);
    expect(allowedTypos(5)).toBe(1);
    expect(allowedTypos(8)).toBe(2);
    expect(fuzzyMatch("wrk", "work")).toBe(false);
  });

  it("ranks exact matches above fuzzy ones", () => {
    const list: Command[] = [
      { id: "fuzzy", group: "A", label: "Reacts" },
      { id: "exact", group: "A", label: "Read me" },
    ];
    expect(ids(searchCommands(list, "read"))[0]).toBe("exact");
  });
});
