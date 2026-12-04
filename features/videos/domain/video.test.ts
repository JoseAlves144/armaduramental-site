import { describe, expect, it } from "vitest";
import { formatDuration, isoDuration } from "./video";

describe("duração de vídeo", () => {
  it.each([
    [59, "1 min"],
    [495, "8 min"],
    [3600, "1 h"],
    [3725, "1 h 2 min"],
  ])("%i s → %s", (seconds, label) => expect(formatDuration(seconds)).toBe(label));

  it.each([
    [495, "PT8M15S"],
    [3600, "PT1H"],
    [0, "PT0S"],
  ])("ISO 8601: %i s → %s", (seconds, iso) => expect(isoDuration(seconds)).toBe(iso));
});
