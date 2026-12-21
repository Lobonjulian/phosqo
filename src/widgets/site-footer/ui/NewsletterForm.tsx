import { Button } from "@/shared/ui/Button/Button";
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
    <form className={style.form} onSubmit={handleSubmit} aria-labelledby="newsletter-title">
      <h4 className={style.form__title} id="newsletter-title">
        Glow Club Newsletter
      </h4>
      <p>
        Suscríbete para recibir lanzamientos exclusivos, novedades fluorescentes y beneficios en tu
        primer pedido.
      </p>

      <div className={style.form__row}>
        <label className={style.sr__only} htmlFor="newsletter-email">
          Email
        </label>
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
