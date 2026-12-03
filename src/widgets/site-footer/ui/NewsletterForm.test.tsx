import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { NewsletterForm } from "./NewsletterForm";

describe("NewsletterForm", () => {
  it("Renderizar por rol/label", () => {
    render(<NewsletterForm />);

    expect(screen.getByRole("form", { name: "Glow Club Newsletter" })).toBeInTheDocument();

    expect(screen.getByLabelText("Email")).toBeInTheDocument();

    expect(screen.getByRole("button", { name: /Suscribirse/i })).toBeInTheDocument();
  });

  it("tipo de botón es submit", () => {
    render(<NewsletterForm />);

    const button = screen.getByRole("button", { name: /Suscribirse/i });

    expect(button).toHaveAttribute("type", "submit");
  });

  it("envía el email y limpia el input", async () => {
    const spy = vi.spyOn(console, "info").mockImplementation(() => {});
    const user = userEvent.setup();

    render(<NewsletterForm />);

    await user.type(screen.getByLabelText("Email"), "a@example.com");
    await user.click(screen.getByRole("button", { name: /Suscribirse/i }));

    expect(spy).toHaveBeenCalledWith("Suscripción:", "a@example.com");
    expect(screen.getByLabelText("Email")).toHaveValue("");
    spy.mockRestore();
  });
});
