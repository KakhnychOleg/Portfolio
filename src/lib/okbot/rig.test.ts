import { describe, expect, it } from "vitest";
import { FLOOR, POSES, foot, mixPose, restOnFloor, rigFrame, rotate, walkPose } from "./rig";

describe("mixPose", () => {
  it("interpolates angles", () => {
    const m = mixPose(POSES.idle, POSES.hovered, 0.5);
    expect(m.lean).toBeCloseTo(-5);
    expect(m.arms).toBeCloseTo(9);
    expect(m.tails).toBeCloseTo(-2.5);
  });

  it("returns the ends at 0 and 1 and clamps outside", () => {
    expect(mixPose(POSES.idle, POSES.slash, 0)).toEqual(POSES.idle);
    expect(mixPose(POSES.idle, POSES.slash, 1)).toEqual(POSES.slash);
    expect(mixPose(POSES.idle, POSES.slash, 2)).toEqual(POSES.slash);
  });

  it("switches discrete fields halfway", () => {
    expect(mixPose(POSES.idle, POSES.slash, 0.49).katana).toBe(false);
    expect(mixPose(POSES.idle, POSES.slash, 0.5).katana).toBe(true);
    expect(mixPose(POSES.idle, POSES.fallen, 0.4).eyes).toBe("open");
    expect(mixPose(POSES.idle, POSES.fallen, 0.6).eyes).toBe("x");
  });
});

describe("geometry", () => {
  it("rotates clockwise in SVG coordinates", () => {
    const [x, y] = rotate([10, 0], 90, [0, 0]);
    expect(x).toBeCloseTo(0);
    expect(y).toBeCloseTo(10);
  });

  it("puts a straight leg's foot one leg length below the hip", () => {
    expect(foot(0, 98)).toEqual([60, 196]);
  });

  it("keeps a standing figure on the floor", () => {
    // The idle feet end just below 190; the lift barely moves him.
    expect(Math.abs(restOnFloor(POSES.idle))).toBeLessThan(3);
  });

  it("lifts a fallen figure so the lowest point rests on the floor", () => {
    const lift = restOnFloor(POSES.fallen);
    // Rotated −90° around the feet, the left arm end is the lowest point: it ends 6.5 px (half
    // a stroke) above the floor, so the round stroke cap touches it.
    const [, armY] = rotate([12, 94], -90, [60, FLOOR]);
    expect(armY + lift).toBeCloseTo(FLOOR - 6.5);
  });

  it("lowers a crouching figure less than its crouch, legs spread", () => {
    expect(restOnFloor(POSES.sneak)).toBeGreaterThan(-14);
  });

  it("builds SVG attributes for every part", () => {
    const f = rigFrame(POSES.idle);
    expect(f.root).toContain(`rotate(0 60 ${FLOOR})`);
    expect(f.legL).toMatch(/^M58 98 L/);
    expect(f.legR).toMatch(/^M62 98 L/);
    expect(f.tails).toBe("rotate(15 98 48)");
  });
});

describe("walkPose", () => {
  it("swings the legs in opposite directions", () => {
    const p = walkPose(Math.PI / 2);
    expect(p.legL).toBeCloseTo(24);
    expect(p.legR).toBeCloseTo(-24);
  });
});
