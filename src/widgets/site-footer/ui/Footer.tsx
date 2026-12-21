import { Link } from "react-router";
import { DATA_CATALOGO, DATA_CONTACTO, DATA_COPYRIGHT, DATA_SOCIAL } from "../data/footerData";
import { NewsletterForm } from "./NewsletterForm";

import style from "./Footer.module.css";

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className={style.footer}>
      <section className={style.footer__column}>
        <div className={style.footer__column_social}>
          <img
            className={style.footer__column_logo}
            src="/phosqo.svg"
            alt="logo empresarial de phosqo"
            width={50}
            height={50}
          />
          <p>
            Brilla con el brillo del cosmos. Cosméticos que hacen destacar. Fórmulas de alta
            pigmentación diseñadas para quien desea crear looks, festivales y experiencias
            nocturnas.
          </p>

          <div className={style.footer__column_social_links}>
            {DATA_SOCIAL.map((item, index) => {
              const Icon = item.icon;
              return (
                <Link key={index} to={item.href} target="_blank" rel="noopener noreferrer">
                  <Icon size={24} />
                </Link>
              );
            })}
          </div>
        </div>

        <div className={style.footer__column_content}>
          {DATA_CATALOGO.map((catalogo, index) => (
            <div key={index}>
              <h4>{catalogo.title}</h4>
              <ul className={style.footer__column_content_list}>
                {catalogo.items.map((item, itemIndex) => (
                  <li key={itemIndex}>
                    <Link to={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={style.footer__column_content}>
          {DATA_CONTACTO.items.map((item, index) => {
            const Icon = item.icon;
            return (
              <p key={index} className={style.footer__column_content_item}>
                <Icon size={24} />
                {item.label}: {item.value}
              </p>
            );
          })}
        </div>

        <NewsletterForm />
      </section>

      <section className={style.footer__copyright}>
        <p>© {CURRENT_YEAR} Phosqo Cosmetic S.A.S. Todos los derechos reservados.</p>
        <div className={style.footer__copyright_links}>
          {DATA_COPYRIGHT.map((item, index) => (
            <Link key={index} to={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
      </section>
    </footer>
  );
}
