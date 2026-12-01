import styles from "./BlurbsFooter.module.css";

const BLURB_TAIL = `${import.meta.env.BASE_URL}assets/home/blurb-tail.svg`;

const blurbs = [
  {
    quote:
      "Jason is the kind of leader who makes teams better. He is intentional about defining workflows, streamlining processes, and building efficiencies that help people do their best work. At the same time, he is a hands-on leader who is willing to roll up his sleeves when needed, whether that means supporting his team, solving a design challenge, or helping meet an important deadline.",
    name: "Sara Scarbrough",
    role: "Director, Curriculum & Instruction",
  },
  {
    quote: "His calm presence and technical knowledge of how design connects to engineering, tools, systems, and process made him a strong manager.  Even when he had the answer, he would ask questions that helped me dig deeper instead of just handing me a solution.",
    name: "Liz Landers",
    role: "Product Designer",
  },
  {
    quote: "Jason is able to turn customer insights into a better user experience. Beyond his design skills, Jason is a strong thought partner, a great collaborator, and someone who consistently goes above and beyond to make the product better. I would recommend him without hesitation.",
    name: "Kevin Shanahan",
    role: "Sr. Director, Product Management",
  },
] as const;

/** Figma `blurbs` — Property 1=>1024 | 920-1024 | <920 */
export function BlurbsFooter() {
  return (
    <footer className={styles.root} data-theme="root" data-section-anchor="blurbs">
      <div className={styles.blurbs} data-figma-name="blurbs">
        <div className={styles.blurbBlock} data-figma-name="blurb-block">
          {blurbs.map((blurb, index) => (
            <article
              className={styles.blurb}
              data-figma-name="blurb"
              key={blurb.name}
              style={{ animationDelay: `calc(${index} * var(--anim-timing-stagger))` }}
            >
              <div className={styles.balloon} data-figma-name="balloon">
                <div className={styles.quoteMark}>“</div>
                <div className={styles.blurbBody} data-figma-name="text">
                  <p>{blurb.quote}</p>
                  <div className={styles.attribution}>
                    <span>- {blurb.name}</span>
                    <span>{blurb.role}</span>
                  </div>
                </div>
              </div>
              <img className={styles.blurbTail} src={BLURB_TAIL} alt="" aria-hidden data-figma-name="tail" />
            </article>
          ))}
        </div>
      </div>
    </footer>
  );
}
