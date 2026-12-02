import { describe, expect, test } from "bun:test";

/**
 * Test de conexión a Context7 (API pública: https://context7.com/api/v1)
 * Requiere salida a internet. Opcional: CONTEXT7_API_KEY para evitar rate limits.
 */

const BASE_URL = "https://context7.com/api/v1";
const HEADERS: Record<string, string> = process.env.CONTEXT7_API_KEY
  ? { Authorization: `Bearer ${process.env.CONTEXT7_API_KEY}` }
  : {};

async function fetchJson(url: string) {
  const res = await fetch(url, { headers: HEADERS, signal: AbortSignal.timeout(20_000) });
  if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText} para ${url}`);
  return (await res.json()) as any;
}

describe("Context7 API", () => {
  test("resuelve el id de una librería (search)", async () => {
    const data = await fetchJson(`${BASE_URL}/search?query=expo%20router`);
    expect(Array.isArray(data.results)).toBe(true);
    expect(data.results.length).toBeGreaterThan(0);

    const expo = data.results.find((r: any) => r.id === "/expo/expo");
    expect(expo).toBeDefined();
    expect(expo.title.toLowerCase()).toContain("expo");
  });

  test("trae documentación de una librería (docs)", async () => {
    const res = await fetch(`${BASE_URL}/expo/expo?type=txt&topic=navigation`, {
      headers: HEADERS,
      signal: AbortSignal.timeout(20_000),
    });
    expect(res.ok).toBe(true);

    const text = await res.text();
    expect(text.length).toBeGreaterThan(200);
    expect(text.toLowerCase()).toContain("expo router");
  });
});
