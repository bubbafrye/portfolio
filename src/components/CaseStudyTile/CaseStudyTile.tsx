import { forwardRef } from "react";
import { themeForCaseStudyId } from "../../../design-tokens/tokens";
import type { CaseStudyTileConfig } from "../../content/caseStudyTiles";
import styles from "./CaseStudyTile.module.css";

type CaseStudyTileProps = {
  config: CaseStudyTileConfig;
  selected?: boolean;
  onClick: () => void;
};

function TileHero({ config }: { config: CaseStudyTileConfig }) {
  return (
    <div
      className={[
        styles.hero,
        styles.heroSmall,
        config.heroImageRounded && styles.heroRounded,
        config.heroImageBorder && styles.heroBorder,
      ]
        .filter(Boolean)
        .join(" ")}
      data-figma-name="img"
    >
      <div className={styles.heroStack}>
        <img className={styles.heroLayer} src={config.heroImage} alt={config.heroImageAlt} />
      </div>
    </div>
  );
}

function HorizontalStatic({ config }: { config: CaseStudyTileConfig }) {
  return (
    <div className={styles.horizontalMain}>
      <h2 className={styles.title}>{config.title}</h2>
      <div className={styles.horizontalBody}>
        <p className={styles.intro}>{config.intro}</p>
        <TileHero config={config} />
      </div>
    </div>
  );
}

function HorizontalHover({ config }: { config: CaseStudyTileConfig }) {
  return (
    <div className={styles.horizontalMain}>
      <h2 className={styles.title}>{config.title}</h2>
      <div className={styles.horizontalBody}>
        <p className={styles.intro}>{config.intro}</p>
        <div className={styles.horizontalAside}>
          <span className={[styles.readMore, styles.readMoreSquare].join(" ")} aria-hidden>
            <span className={styles.readMoreHighlight} aria-hidden />
            <span className={styles.readMoreLabel}>Read more...</span>
          </span>
        </div>
      </div>
    </div>
  );
}

/** Figma team / tools horizontal tiles. Project tiles live in `ProjectTile`. */
export const CaseStudyTile = forwardRef<HTMLButtonElement, CaseStudyTileProps>(function CaseStudyTile(
  { config, selected = false, onClick },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      className={[styles.tile, styles.tileHorizontal].join(" ")}
      data-theme={themeForCaseStudyId(config.id)}
      data-figma-name={config.id}
      data-selected={selected || undefined}
      aria-expanded={selected}
      aria-label={`${config.title} case study`}
      onClick={onClick}
    >
      <div className={[styles.layer, styles.layerUp].join(" ")} data-figma-variant="tile-up">
        <div className={styles.layerInner}>
          <HorizontalStatic config={config} />
        </div>
      </div>
      <div className={[styles.layer, styles.layerHover].join(" ")} data-figma-variant="tile-hover">
        <div className={styles.layerInner}>
          <HorizontalHover config={config} />
        </div>
      </div>
    </button>
  );
});
