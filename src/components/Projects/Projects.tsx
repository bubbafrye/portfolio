import { forwardRef } from "react";
import type { ProjectTileConfig } from "../../content/caseStudyTiles";
import { ProjectTile } from "../ProjectTile";
import styles from "./Projects.module.css";

type ProjectsProps = {
  tiles: readonly ProjectTileConfig[];
  selectedId?: ProjectTileConfig["id"] | null;
  isSelected?: (id: ProjectTileConfig["id"]) => boolean;
  onTileClick: (id: ProjectTileConfig["id"]) => void;
};

/**
 * Figma `projects` — Property 1=tiles-lg | tiles-sm.
 * Instances `project-tile` for each case study.
 */
export const Projects = forwardRef<HTMLDivElement, ProjectsProps>(function Projects(
  { tiles, selectedId, isSelected, onTileClick },
  ref,
) {
  return (
    <div ref={ref} className={styles.root} data-figma-name="projects" data-figma-variant="tiles-lg">
      {tiles.map((config) => (
        <ProjectTile
          key={config.id}
          config={config}
          selected={isSelected ? isSelected(config.id) : selectedId === config.id}
          onClick={() => onTileClick(config.id)}
        />
      ))}
    </div>
  );
});
