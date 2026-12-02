import style from "./Footer.module.css";
import { NewsletterForm } from "./NewsletterForm";

const DATA_COPYRIGHT = [
  { label: "Aviso Legal", href: "/legal" },
  { label: "Privacidad", href: "/privacy" },
  { label: "Cookies", href: "/cookies" },
  { label: "Envíos y Devoluciones", href: "/shipping" },
];

const DATA_SOCIAL = [
  { label: "Facebook", href: "https://www.facebook.com/phosqo", icon: "/facebook.svg" },
  { label: "Instagram", href: "https://www.instagram.com/phosqo", icon: "/instagram.svg" },
  { label: "Twitter", href: "https://www.twitter.com/phosqo", icon: "/twitter.svg" },
  { label: "YouTube", href: "https://www.youtube.com/channel/UCPhosqo", icon: "/youtube.svg" },
];

const DATA_CATALOGO = [
  {
    title: "Catálogo & glow",
    items: [
      { label: "Colecciones UV Líquidas", href: "/catalogo/maquillaje" },
      { label: "Brillantes Fosforescentes", href: "/catalogo/cuidado-de-la-piel" },
      { label: "Glitter Biodegradable Neón", href: "/catalogo/fragancias" },
      { label: "Colección Midnight Glow", href: "/catalogo/accesorios" },
      { label: "Colección Solar Cyber", href: "/catalogo/ediciones-limitadas" },
    ],
  },
];

const DATA_CONTACTO = {
  title: "Contacto y Boutique",
  items: [
    { icon: "/location.svg", label: "Dirección", value: "Colombia 23, Bogotá, Colombia." },
    { icon: "/email.svg", label: "Email", value: "info@phosqo.com" },
    { icon: "/calendar.svg", label: "Lun - Sáb: 10:00 - 20:00", value: "lunes a sábado" },
  ],
};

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
            {DATA_SOCIAL.map((item, index) => (
              <a key={index} href={item.href} target="_blank" rel="noopener noreferrer">
                <img src={item.icon} alt={item.label} width={24} height={24} />
              </a>
            ))}
          </div>
        </div>

        <div className={style.footer__column_content}>
          {DATA_CATALOGO.map((catalogo, index) => (
            <div key={index}>
              <h4>{catalogo.title}</h4>
              <ul className={style.footer__column_content_list}>
                {catalogo.items.map((item, itemIndex) => (
                  <li key={itemIndex}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={style.footer__column_content}>
          {DATA_CONTACTO.items.map((item, index) => (
            <p key={index} className={style.footer__column_content_item}>
              <img src={item.icon} alt={item.label} width={24} height={24} />
              {item.label}: {item.value}
            </p>
          ))}
        </div>

        <NewsletterForm />
      </section>

      <section className={style.footer__copyright}>
        <p>© {CURRENT_YEAR} Phosqo Cosmetic S.A.S. Todos los derechos reservados.</p>
        <div className={style.footer__copyright_links}>
          {DATA_COPYRIGHT.map((item, index) => (
            <a key={index} href={item.href}>
              {item.label}
            </a>
          ))}
        </div>
      </section>
    </footer>
  );
}
