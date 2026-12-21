import type { BaseDirection, ReorderMode } from "xterm-addon-bidi";

export interface BidiConfig {
  enabled: boolean;
  direction: BaseDirection;
  reorder: ReorderMode;
}

export const DEFAULTS: BidiConfig = { enabled: true, direction: "auto", reorder: "auto" };

const DIRECTIONS: readonly string[] = ["auto", "ltr", "rtl"];
const REORDER_MODES: readonly string[] = ["auto", "always", "never"];

/** Reads the `bidi` section of Tabby's config.yaml, falling back to the defaults on bad values. */
export function readConfig(store: { bidi?: Partial<Record<keyof BidiConfig, unknown>> } | undefined): BidiConfig {
  const raw = store?.bidi ?? {};
  return {
    enabled: raw.enabled !== false,
    direction: DIRECTIONS.includes(raw.direction as string) ? (raw.direction as BaseDirection) : DEFAULTS.direction,
    reorder: REORDER_MODES.includes(raw.reorder as string) ? (raw.reorder as ReorderMode) : DEFAULTS.reorder,
  };
}
