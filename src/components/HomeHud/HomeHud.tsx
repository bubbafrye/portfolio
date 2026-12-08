import styles from "./HomeHud.module.css";

const HOME_ASSETS = {
  phone: `${import.meta.env.BASE_URL}assets/home/phone.svg`,
  mail: `${import.meta.env.BASE_URL}assets/home/mail.svg`,
  resume: `${import.meta.env.BASE_URL}assets/home/resume.svg`,
  linkedin: `${import.meta.env.BASE_URL}assets/home/linkedin.svg`,
} as const;

const contactItems = [
  {
    id: "phone",
    href: "tel:+12066012882",
    label: "Call Jason Hurst Frye",
    tooltip: "(206) 601-2882",
    src: HOME_ASSETS.phone,
  },
  {
    id: "mail",
    href: "mailto:jason@hurstfrye.com",
    label: "Email Jason Hurst Frye",
    tooltip: "jason@hurstfrye.com",
    src: HOME_ASSETS.mail,
  },
  {
    id: "resume",
    href: "/",
    label: "Resume",
    tooltip: "resume",
    src: HOME_ASSETS.resume,
  },
  {
    id: "linkedin",
    href: "https://www.linkedin.com/in/hurstfrye/",
    label: "LinkedIn",
    tooltip: "linkedin",
    src: HOME_ASSETS.linkedin,
    external: true,
  },
] as const;

type HomeHudProps = {
  visible: boolean;
  onOpenResume: () => void;
};

/** Figma home HUD — Property 1=HUD->1024 | HUD-920-1024 | HUD-<920 (name + deets only) */
export function HomeHud({ visible, onOpenResume }: HomeHudProps) {
  return (
    <header
      className={visible ? `${styles.root} ${styles.visible}` : styles.root}
      data-figma-name="HUD"
      aria-hidden={!visible}
      inert={!visible ? true : undefined}
    >
      <div className={styles.inner} data-figma-name="HUD">
        <div className={styles.name} data-figma-name="name">
          <p>Jason Hurst Frye</p>
        </div>

        <div className={styles.deets} data-figma-name="deets">
          <div className={styles.contacts} data-figma-name="contact-buttons" aria-label="Contact links">
            {contactItems.map((item) => {
              if (item.id === "resume") {
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={styles.contactLink}
                    aria-label={item.label}
                    onClick={onOpenResume}
                  >
                    <img className={styles.contactIcon} src={item.src} alt="" />
                    <span className={styles.contactTooltip} aria-hidden>
                      {item.tooltip}
                    </span>
                  </button>
                );
              }

              const external = "external" in item && item.external;
              return (
                <a
                  key={item.id}
                  className={styles.contactLink}
                  href={item.href}
                  aria-label={item.label}
                  rel={external ? "noreferrer" : undefined}
                  target={external ? "_blank" : undefined}
                >
                  <img className={styles.contactIcon} src={item.src} alt="" />
                  <span className={styles.contactTooltip} aria-hidden>
                    {item.tooltip}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
