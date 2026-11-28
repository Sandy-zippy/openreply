import { describe, expect, it } from "vitest";
import { createErrorThrottle } from "@/lib/queue/dm-worker";

describe("createErrorThrottle", () => {
  it("reports a message once per window and counts the repeats", () => {
    let t = 0;
    const gate = createErrorThrottle(1000, () => t);
    expect(gate("ERR max requests")).toEqual({ suppressed: 0 });
    t = 10;
    expect(gate("ERR max requests")).toBeNull();
    expect(gate("ERR max requests")).toBeNull();
    t = 1010;
    expect(gate("ERR max requests")).toEqual({ suppressed: 2 });
  });

  it("tracks different messages separately", () => {
    const gate = createErrorThrottle(1000, () => 0);
    expect(gate("a")).toEqual({ suppressed: 0 });
    expect(gate("b")).toEqual({ suppressed: 0 });
    expect(gate("a")).toBeNull();
  });
});
