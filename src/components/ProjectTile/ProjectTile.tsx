import { themeForCaseStudyId } from "../../../design-tokens/tokens";
import type { ProjectTileConfig } from "../../content/caseStudyTiles";
import styles from "./ProjectTile.module.css";

type ProjectTileProps = {
  config: ProjectTileConfig;
  selected?: boolean;
  onClick: () => void;
};

/**
 * Figma `project-tile` — Property 1=lg-up | lg-over | sm-up | sm-hover.
 * One structure for every instance; size variants are CSS breakpoints.
 */
export function ProjectTile({ config, selected = false, onClick }: ProjectTileProps) {
  const titleText = config.title.join(" ");

  return (
    <button
      type="button"
      className={styles.root}
      data-theme={themeForCaseStudyId(config.id)}
      data-figma-name="project-tile"
      data-selected={selected || undefined}
      aria-expanded={selected}
      aria-label={`${titleText} case study`}
      onClick={onClick}
    >
      <div className={[styles.layer, styles.layerUp].join(" ")} data-figma-variant="lg-up">
        <div className={styles.mainBlock} data-figma-name="main-block">
          <div className={styles.content} data-figma-name="Content">
            <div className={styles.static} data-figma-name="static">
              <h2 className={styles.title}>
                {config.title.map((line) => (
                  <span key={line} className={styles.titleLine}>
                    {line}
                  </span>
                ))}
              </h2>
              <div
                className={[styles.img, config.heroBorder && styles.imgBorder].filter(Boolean).join(" ")}
                data-figma-name="img"
              >
                <img src={config.heroImage} alt={config.heroImageAlt} />
              </div>
              <p className={styles.project}>
                <span className={styles.label}>Project:</span>
                <span> {config.project}</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className={[styles.layer, styles.layerHover].join(" ")} data-figma-variant="lg-over">
        <div className={styles.mainBlock} data-figma-name="main-block">
          <div className={styles.content} data-figma-name="Content">
            <div className={styles.hover} data-figma-name="hover">
              <h2 className={styles.titleHover}>
                {config.title.map((line) => (
                  <span key={line} className={styles.titleLine}>
                    {line}
                  </span>
                ))}
              </h2>
              <div className={styles.results}>
                <p className={styles.resultsLead}>
                  <span className={styles.label}>Result:</span>
                </p>
                <ul className={styles.resultsList}>
                  {config.results.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className={styles.btn} data-figma-name="btn">
                <span className={styles.readMore} aria-hidden>
                  <span className={styles.readMoreHighlight} aria-hidden />
                  <span className={styles.readMoreLabel}>Read more...</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </button>
  );
}
