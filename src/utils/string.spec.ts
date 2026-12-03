import { describe, expect, it } from "vitest";
import { slug } from "./string";

describe("slug", () => {
  it("convierte a minúsculas y sustituye espacios por guiones", () => {
    expect(slug("Real Madrid")).toBe("real-madrid");
  });

  it("elimina acentos y diacríticos", () => {
    expect(slug("Atlético Ñandú Müller")).toBe("atletico-nandu-muller");
  });

  it("colapsa caracteres especiales consecutivos en un solo guion", () => {
    expect(slug("Real Madrid – Atlético!!!")).toBe("real-madrid-atletico");
    expect(slug("a   b___c")).toBe("a-b-c");
  });

  it("elimina guiones y espacios al inicio y al final", () => {
    expect(slug("  --Hola mundo--  ")).toBe("hola-mundo");
  });

  it("acepta números", () => {
    expect(slug(2027)).toBe("2027");
    expect(slug("Liga 2026/27")).toBe("liga-2026-27");
  });

  it("devuelve cadena vacía para null, undefined o cadenas sin alfanuméricos", () => {
    expect(slug(null)).toBe("");
    expect(slug(undefined)).toBe("");
    expect(slug("")).toBe("");
    expect(slug("!!! ---")).toBe("");
  });

  it("es idempotente", () => {
    const once = slug("Fútbol & Baloncesto");
    expect(slug(once)).toBe(once);
  });
});
