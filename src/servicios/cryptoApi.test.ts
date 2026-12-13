import { describe, it, expect, vi, afterEach } from "vitest";
import { fetchCryptos } from "./cryptoApi";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("fetchCryptos", () => {
  it("devuelve las criptomonedas correctamente", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        bitcoin: { usd: 47000 },
        ethereum: { usd: 1450 },
        solana: { usd: 58 }
      })
    }));

    const result = await fetchCryptos();

    expect(result).toHaveLength(3);
    expect(result[0].name).toBe("Bitcoin");
    expect(result[0].price).toBe(47000);
  });

  it("maneja errores de la API", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: false
    }));

    await expect(fetchCryptos()).rejects.toThrow();
  });
});