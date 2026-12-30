import { afterEach, describe, expect, it, vi } from "vitest";

/** The names a copy of the plugin registers under, read with a given Vite mode. */
async function namesIn(mode: string) {
  vi.resetModules();
  vi.stubEnv("MODE", mode);
  const { PLUGIN_ID, PLUGIN_NAME, PLUGIN_LABEL } = await import("../src/ingv/constants");
  return { id: PLUGIN_ID, name: PLUGIN_NAME, label: PLUGIN_LABEL };
}

describe("copies of the plugin", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it.each([
    ["production", "ingv-geolibre", "INGV Earthquakes"],
    ["dev", "ingv-geolibre-dev", "INGV Earthquakes (dev)"],
    // It takes the place of the released plugin: same id, only the names tell.
    ["local-copy", "ingv-geolibre", "INGV Earthquakes (local)"],
  ])("%s", async (mode, id, name) => {
    expect(await namesIn(mode)).toEqual({ id, name, label: name });
  });
});
