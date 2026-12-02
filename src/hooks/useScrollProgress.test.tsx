import { act, render } from "@testing-library/react";
import { useRef } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { progressOf, useScrollProgress } from "./useScrollProgress";

describe("progressOf", () => {
  it("maps the scroll through a tall element to 0..1", () => {
    expect(progressOf({ top: 0, height: 3000 }, 1000)).toBe(0);
    expect(progressOf({ top: -1000, height: 3000 }, 1000)).toBe(0.5);
    expect(progressOf({ top: -2000, height: 3000 }, 1000)).toBe(1);
  });

  it("clamps before and after the element", () => {
    expect(progressOf({ top: 500, height: 3000 }, 1000)).toBe(0);
    expect(progressOf({ top: -9000, height: 3000 }, 1000)).toBe(1);
  });

  it("handles elements shorter than the viewport", () => {
    expect(progressOf({ top: 10, height: 500 }, 1000)).toBe(0);
    expect(progressOf({ top: -1, height: 500 }, 1000)).toBe(1);
  });
});

describe("useScrollProgress", () => {
  afterEach(() => vi.restoreAllMocks());

  function Probe({
    onProgress,
    enabled = true,
  }: {
    onProgress: (p: number) => void;
    enabled?: boolean;
  }) {
    const ref = useRef<HTMLDivElement>(null);
    useScrollProgress(ref, onProgress, enabled);
    return <div ref={ref} />;
  }

  it("reports once on mount and batches scroll events into one frame", () => {
    const frames: FrameRequestCallback[] = [];
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((cb) => frames.push(cb));
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
      top: -384,
      height: 1536,
    } as DOMRect);
    const onProgress = vi.fn();
    render(<Probe onProgress={onProgress} />);
    expect(onProgress).toHaveBeenCalledTimes(1);

    for (let i = 0; i < 20; i++) window.dispatchEvent(new Event("scroll"));
    expect(frames).toHaveLength(1);
    act(() => frames[0](0));
    expect(onProgress).toHaveBeenCalledTimes(2);
    expect(onProgress).toHaveBeenLastCalledWith(0.5); // jsdom innerHeight is 768
  });

  it("does nothing when disabled", () => {
    const onProgress = vi.fn();
    render(<Probe onProgress={onProgress} enabled={false} />);
    window.dispatchEvent(new Event("scroll"));
    expect(onProgress).not.toHaveBeenCalled();
  });
});
