import { features } from "@/entities/home-feature/data/feature";
import { SectionHeader } from "@/shared/ui/SectionHeader";
import style from "./FeaturesShowcase.module.css";

export function FeaturesShowcase() {
  const [left, right] = [features.slice(0, 2), features.slice(2)];

  return (
    <section id="feature" className={style.feature}>
      <div className={style.feature__title}>
        <SectionHeader
          title="Donde la Belleza"
          highlight="se encuentra con el Brillo"
          subtitle="Combinando salud, innovación y diversión con productos diseñados para una experiencia nocturna inigualable."
        />
      </div>

      <div className={style.feature__grid}>
        <ul className={`${style.feature__cards} ${style.feature__cardsLeft}`}>
          {left.map((f) => {
            const Icon = f.icon;
            return (
              <li key={f.id} className={style.feature__card}>
                <Icon className={style.feature__icon} />
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            );
          })}
        </ul>

        <img
          className={style.feature__image}
          src="/images/feature/Línea_de_cosméticos_PHOSQO.avif"
          alt="Línea de cosméticos PHOSQO"
          width={400}
          height={500}
        />

        <ul className={`${style.feature__cards} ${style.feature__cardsRight}`}>
          {right.map((f) => {
            const Icon = f.icon;
            return (
              <li key={f.id} className={style.feature__card}>
                <Icon className={style.feature__icon} />
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
