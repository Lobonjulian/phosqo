import { Button } from "@/shared/ui/Button/Button";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { NAV_ITEMS } from "../data/navigation";
import { HeaderMobile } from "./HeaderMobile";
import { MdSearch } from "react-icons/md";

import style from "./Header.module.css";

export function Header() {
  const [searchOpen, setSearchOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) inputRef.current?.focus();
  }, [searchOpen]);

  return (
    <header className={style.header}>
      <div className={style.header__container}>
        <div className={style.header__logo}>
          <Link to="/">
            <img src="/phosqo.svg" alt="Phosqo" width={65} height={65} />
          </Link>
        </div>

        <HeaderMobile />

        <nav aria-label="Navegación Principal">
          <ul className={style.header__nav}>
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link to={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={style.header__action}>
          <Button
            label={<MdSearch />}
            aria-expanded={searchOpen}
            aria-controls="buscador"
            aria-label={searchOpen ? "Cerrar buscador" : "Abrir buscador"}
            onClick={() => setSearchOpen((o) => !o)}
            variant="icon"
          />
          {searchOpen && (
            <input
              id="buscador"
              ref={inputRef}
              type="search"
              className={style.header__input}
              placeholder="Buscar brillo UV..."
            />
          )}
          <Button label="Registrarse" />
        </div>
      </div>
    </header>
  );
}
