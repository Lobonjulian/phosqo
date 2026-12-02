import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./Button";

describe("Button component", () => {
  it("muestra el texto correcto", () => {
    render(<Button label="Haz Click Aquí" />);

    expect(screen.getByRole("button")).toHaveTextContent("Haz Click Aquí");
  });

  it("aplica la clase CSS correcta y añade las clases personalizadas", () => {
    render(<Button label="Haz Click Aquí" className="mi-clase" />);

    const button = screen.getByRole("button");

    expect(button).toHaveClass("mi-clase");
    expect(button.className).toContain("btn--primary");
  });

  it("permite utilizar atributos de accesibilidad y otros atributos HTML estándar", () => {
    render(<Button label="Buscar" aria-label="Buscar..." aria-describedby="descripcion" />);

    const button = screen.getByRole("button", {
      name: "Buscar...",
    });

    expect(button).toHaveAttribute("aria-describedby", "descripcion");
  });

  it("permite utilizar atributos nativos como disabled", () => {
    render(<Button label="Enviar" disabled />);

    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("el botón como un enlace", () => {
    render(
      <Button
        label="Haz Click Aquí"
        href="https://example.com"
        aria-label="Visitar pagina externa"
      />,
    );

    const link = screen.getByRole("link", { name: "Visitar pagina externa" });

    expect(link).toHaveAttribute("href", "https://example.com");
  });

  it("dispara el evento onClick cuando se hace clic", async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();

    render(<Button label="Haz Click Aquí" onClick={handleClick} />);

    await user.click(screen.getByRole("button"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
