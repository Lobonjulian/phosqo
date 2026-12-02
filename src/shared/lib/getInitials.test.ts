import { describe, expect, it } from "vitest";
import { getInitials } from "./getInitials";

describe("getInitials.", () => {
  it("devuelve las iniciales correctas", () => {
    expect(getInitials("Valeria Ruiz")).toBe("VR");
  });

  it("maneja nombres con espacios adicionales", () => {
    expect(getInitials("  Valeria   Ruiz  ")).toBe("VR");
    expect(getInitials("  Jane  ")).toBe("J");
  });

  it("maneja nombres con caracteres especiales", () => {
    expect(getInitials("José Ángel")).toBe("JA");
    expect(getInitials("O'Connor")).toBe("O");
  });

  it("maneja solo un nombre", () => {
    expect(getInitials("Valeria")).toBe("V");
  });
});
