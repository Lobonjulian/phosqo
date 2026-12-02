import { Button } from "@/shared/ui/Button";
import { useState } from "react";
import style from "./Footer.module.css";

export function NewsletterForm() {
  const [email, setEmail] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.info("Suscripción:", email);
    setEmail("");
  }

  return (
    <form className={style.form} onSubmit={handleSubmit}>
      <h4>GLOW CLUB NEWSLETTER</h4>
      <p>
        Suscríbete para recibir lanzamientos exclusivos, novedades fluorescentes y beneficios en tu
        primer pedido.
      </p>
      <label className={style.sr__only} htmlFor="newsletter-email">
        GLOW CLUB NEWSLETTER
      </label>
      <div className={style.form__row}>
        <input
          id="newsletter-email"
          className={style.form__input}
          type="email"
          required
          placeholder="tu@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Button type="submit" label="Suscribirse" />
      </div>
    </form>
  );
}
