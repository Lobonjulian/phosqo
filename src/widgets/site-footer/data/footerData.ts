import { FaFacebook, FaInstagram, FaRegClock, FaSquareXTwitter, FaYoutube } from "react-icons/fa6";
import { MdOutlineLocationOn, MdOutlineMail } from "react-icons/md";

const DATA_COPYRIGHT = [
  { label: "Aviso Legal", href: "/legal" },
  { label: "Privacidad", href: "/privacy" },
  { label: "Cookies", href: "/cookies" },
  { label: "Envíos y Devoluciones", href: "/shipping" },
];

const DATA_SOCIAL = [
  { label: "Facebook", href: "https://www.facebook.com/phosqo", icon: FaFacebook },
  { label: "Instagram", href: "https://www.instagram.com/phosqo", icon: FaInstagram },
  { label: "Twitter", href: "https://www.twitter.com/phosqo", icon: FaSquareXTwitter },
  { label: "YouTube", href: "https://www.youtube.com/channel/UCPhosqo", icon: FaYoutube },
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
    { icon: MdOutlineLocationOn, label: "Dirección", value: "Colombia 23, Bogotá, Colombia." },
    { icon: MdOutlineMail, label: "Email", value: "info@phosqo.com" },
    { icon: FaRegClock, label: "Lun - Sáb: 10:00 - 20:00", value: "lunes a sábado" },
  ],
};

export { DATA_CATALOGO, DATA_CONTACTO, DATA_COPYRIGHT, DATA_SOCIAL };
