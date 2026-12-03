import { Button } from "@/shared/ui/Button/Button";
import { SectionHeader } from "@/shared/ui/SectionHeader";
import style from "./FinalCta.module.css";

export function FinalCta() {
  return (
    <section className={style.cta}>
      <div className={style.cta__container}>
        <SectionHeader
          title="¡Ilumina tus Noches con Phosqo!"
          subtitle="Apoya tu imagen y personalidad con productos que te hacen brillar. Seguros, divertidos y naturalmente resplandecientes."
        />
        <Button label="COMPRAR AHORA" href="#comprar" />
      </div>
    </section>
  );
}
