import { Link } from "react-router";

export function NotFoundPage() {
  return (
    <section>
      <h1>404</h1>
      <h2>Página no encontrada</h2>
      <p>Lo sentimos,la página que busca no existe.</p>
      <Link to="/">Volver al inicio</Link>
    </section>
  );
}
