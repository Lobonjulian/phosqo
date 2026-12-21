import { testimonials } from "@/entities/testimonial/data/testimonial";
import { getInitials } from "@/shared/lib/getInitials";
import { SectionHeader } from "@/shared/ui/SectionHeader";
import style from "./TestimonialWall.module.css";
import { MdOutlineStarRate } from "react-icons/md";

const TOTAL_STARS = 5 as const;

function StarRating({ value }: { value: number }) {
  const stars = Array.from({ length: TOTAL_STARS }, (_, i) => i < value);
  return (
    <div className={style.stars} aria-label={`${value} de ${TOTAL_STARS} estrellas`}>
      {stars.map((filled, i) => (
        <span key={i} className={filled ? style.starFull : style.starEmpty} aria-hidden="true">
          <MdOutlineStarRate />
        </span>
      ))}
    </div>
  );
}

export function TestimonialWall() {
  return (
    <section className={style.testimonial}>
      <div className={style.testimonial__titles}>
        <SectionHeader eyebrow="Lo que dicen de nosotros" title="Voces del Glow Club" />
      </div>
      <ul className={style.testimonial__grid}>
        {testimonials.map((testimonial) => (
          <li key={testimonial.id} className={style.testimonial__card}>
            <StarRating value={testimonial.rating} />
            <blockquote className={style.testimonial__quote}>{testimonial.quote}</blockquote>
            <div className={style.testimonial__content}>
              {testimonial.avatar ? (
                <img
                  className={style.testimonial__avatar}
                  src={testimonial.avatar}
                  alt={testimonial.author}
                  width={48}
                  height={48}
                />
              ) : (
                <div className={style.testimonial__avatarFallback} aria-label={testimonial.author}>
                  {getInitials(testimonial.author)}
                </div>
              )}
              <div className={style.testimonial__text}>
                <p className={style.testimonial__author}>{testimonial.author}</p>
                <p className={style.testimonial__city}>{testimonial.city}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
