import { useEffect, useState } from "react";
import { SeeMoreBtn } from "../SeeMoreBtn";
import styles from "./HomeModule.module.css";

export type HomeTarget = "projects";

type HomeModuleProps = {
  onNavigate: (target: HomeTarget) => void;
  onOpenResume: () => void;
};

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
    full: { width: 42, height: 45 },
  },
  {
    id: "mail",
    href: "mailto:jason@hurstfrye.com",
    label: "Email Jason Hurst Frye",
    tooltip: "jason@hurstfrye.com",
    src: HOME_ASSETS.mail,
    full: { width: 43, height: 45 },
  },
  {
    id: "resume",
    href: "/",
    label: "Resume",
    tooltip: "resume",
    src: HOME_ASSETS.resume,
    full: { width: 43, height: 45 },
  },
  {
    id: "linkedin",
    href: "https://www.linkedin.com/in/hurstfrye/",
    label: "LinkedIn",
    tooltip: "linkedin",
    src: HOME_ASSETS.linkedin,
    full: { width: 43, height: 45 },
    external: true,
  },
] as const;

const CTA_LABEL_WIDE = "Here are some things I've built";
const CTA_LABEL_NARROW = "Here are some things I've built...";

function ContactButtons({ onOpenResume }: { onOpenResume: () => void }) {
  return (
    <div className={styles.contactButtons} aria-label="Contact links">
      {contactItems.map((item) => {
        const size = item.full;
        const external = "external" in item && item.external;

        if (item.id === "resume") {
          return (
            <button
              className={styles.contactLink}
              type="button"
              aria-label={item.label}
              data-contact-id={item.id}
              key={item.id}
              style={size}
              onClick={onOpenResume}
            >
              <img className={styles.contactIcon} src={item.src} alt="" />
              <span className={styles.contactTooltip} aria-hidden>
                {item.tooltip}
              </span>
            </button>
          );
        }

        return (
          <a
            className={styles.contactLink}
            href={item.href}
            aria-label={item.label}
            data-contact-id={item.id}
            key={item.id}
            rel={external ? "noreferrer" : undefined}
            target={external ? "_blank" : undefined}
            style={size}
          >
            <img className={styles.contactIcon} src={item.src} alt="" />
            <span className={styles.contactTooltip} aria-hidden>
              {item.tooltip}
            </span>
          </a>
        );
      })}
    </div>
  );
}

export function HomeModule({ onNavigate, onOpenResume }: HomeModuleProps) {
  const [narrowCta, setNarrowCta] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 919px)");
    const update = () => setNarrowCta(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <section className={styles.root} data-figma-name="home-full">
      <div className={styles.inner}>
        <div className={styles.content}>
          <div className={styles.leftBlock} data-figma-name="left">
            <h1>
              Hi. I’m Jason Hurst Frye,
              <br />
              the guy with two last names.
            </h1>
            <div className={styles.introCopy}>
              <p>I like building things.</p>
              <p>I really like helping teams build even bigger things.</p>
              {/* Figma intro text node is 114px: two lines + trailing empty 38px line */}
              <p className={styles.introSpacer} aria-hidden>
                &nbsp;
              </p>
            </div>
            <div className={styles.linksBlock} data-figma-name="links">
              <div className={styles.linksBody}>
                <SeeMoreBtn
                  direction="point-down"
                  label={narrowCta ? CTA_LABEL_NARROW : CTA_LABEL_WIDE}
                  onClick={() => onNavigate("projects")}
                  className={styles.ctaButton}
                />
              </div>
            </div>
          </div>

          <aside className={styles.rightBlock} data-figma-name="right">
            <h2>
              Reach out. <br className={styles.reachBreak} />
              Say hi.
            </h2>
            <p>Let’s build something together.</p>
            <ContactButtons onOpenResume={onOpenResume} />
          </aside>
        </div>
      </div>
    </section>
  );
}
