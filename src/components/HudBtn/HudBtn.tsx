import styles from "./HudBtn.module.css";

type HudBtnProps = {
  label: string;
  onClick?: () => void;
};

/**
 * Figma `HUD-btn` — Property 1=btn-default | btn-hover | btn-pressed.
 * Hover / pressed are CSS states on the same control.
 */
export function HudBtn({ label, onClick }: HudBtnProps) {
  return (
    <button type="button" className={styles.root} onClick={onClick} data-figma-name="HUD-btn">
      <span className={styles.label}>{label}</span>
    </button>
  );
}
