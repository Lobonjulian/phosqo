import styles from "./SectionHeader.module.css";

export interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  highlight?: string;
}

export function SectionHeader({ title, highlight, subtitle, eyebrow }: SectionHeaderProps) {
  return (
    <>
      {eyebrow && <p className={styles.sectionHeaderEyebrow}>{eyebrow}</p>}
      <hgroup className={styles.sectionHeader}>
        <h2 className={styles.sectionHeaderTitle}>
          {title}
          {highlight && (
            <>
              {" "}
              <span className={styles.sectionHeaderHighlight}>{highlight}</span>
            </>
          )}
        </h2>
        {subtitle && <p className={styles.sectionHeaderSubtitle}>{subtitle}</p>}
      </hgroup>
    </>
  );
}
