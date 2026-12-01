const base = import.meta.env.BASE_URL;

/** Copy from Figma cs-state-submission — node 3392:2875 */
export const csStateSubmissionCaseStudy = {
  id: "cs-state-submissions" as const,
  heroImage: `${base}assets/cs-state-submissions/hero.png`,
  heroImageAlt: "State submission response tooling interface",
  overview: {
    title: "Overview",
    meta: [
      { label: "Role", value: "Design Lead" },
      { label: "Timeline", value: "1 month" },
      {
        label: "Goal",
        value:
          "Design tooling to support state submission responses effecting hundreds of lessons securing $4M in ARR.",
      },
    ],
  },
  challenge: {
    heading: "The Challenge",
    problemStatement:
      "How do we react to and collate hundreds of lesson-specific feedbacks with visual and written responses in an incredibly tight turnaround?",
    goals: [
      "Support written and visual responses to third-party feedback.",
      "Present responses in an accessible, easy to read format that includes original references, feedback and responses.",
    ],
    constraints: [
      "With less than two weeks to compile and react to hundreds of targeted feedbacks, we needed tooling to support bulk responses in a clean, repeatable format.",
    ],
  },
  research: {
    heading: "Research & Key Findings",
    methodology: [
      "I evaluated a sample of the feedback provided, looking for common formatting and structure.",
      "I spoke with key members of the internal Curriculum team to understand how they were planning on responding and what content they were intending to provide",
      "I reviewed the submission criteria provided by the state feedback team, identifying strict requirements versus nice-to-haves.",
      "With a mandatory fast turnaround, I utilized Cursor to rapidly iterate on ideas and buildout.",
    ],
    findings: [
      "Hundreds of lessons were targeted for resubmission, most with two to three individual feedback notes, ranking from 'acceptable' to 'needs attention' and 'must fix'.  Tooling would need to support filtering for the most critical fixes first.",
      "Tooling was needed for the collection of responses as well as individual report export for each lesson.",
    ],
    image: {
      src: `${base}assets/cs-state-submissions/research-wireframe.png`,
      caption: "Initial wireframe used to inform first pass in Cursor",
    },
  },
  user: {
    heading: "Understanding the User",
    audience:
      "Internal users providing feedback, both written and visual, to each line item returned to us that needed to be addressed.",
    problem:
      "We needed a central tooling option that allowed for the import of original submission materials, external feedback, and internal response proposals that could then export a clean, accessible report for third-party review.",
  },
  process: {
    heading: "Design Process",
    ideation:
      "After evaluating the project criteria, I developed some sketches and wireframes for a potential dashboard that would import feedback and allow user-input for responses.",
    executionBullets: [
      "I focused initially on laying out clear areas of action for a single-page application. One half containing initial submission data and response feedback from the auditors, and the other half echoing that format with visual and written responses by internal SMEs.",
      "I was able to convert the state's feedback data to a .csv file and use that to drive the population of different fields in an app.  This .csv then functioned as a 'brain', containing both incoming and outgoing feedback data as well as pathing to supportive imagery.  This data was used to populate an app I began building with Cursor and Figma.",
      "With live text input and drag-drop image support from the app updating the .csv, we were able to allow multiple users at once to upload and edit a growing repository of feedback, sorted by grade band.",
    ],
    prototype: {
      src: `${base}assets/cs-state-submissions/process-sample.png`,
      caption: "Sample screen showing initial submission and response.",
    },
  },
  solution: {
    heading: "The Solution",
    intro: "In roughly a week, I was able to use Cursor to build out a standalone application that:",
    bullets: [
      "Supported multiple concurrent users.",
      "Imported external feedback along with specific standards criteria and initial submission details.",
      "Provided drag-drop image upload and live text entry, situated in-context with the associated feedback with robust filtering so individual users could target specific feedback areas, bypassing the noise of hundreds of unrelated data.",
      "Distilled several hundred feedback responses into cohesive single-page responses.",
      "Exported WCAG-Accessible .pdf files for each response, both as a bulk option and per-page, using conditional name formatting based off of criteria within the feedback.",
    ],
    collaboration:
      "Throughout this process I worked closely with my Curriculum team, ensuring that the tooling was meeting the evolving needs of the project.  As we progressed through the feedback, it became quickly apparent that robust filtering was needed to allow specific individuals to constrain their focus without interfering with the work of others.  The app evolved quickly over the first week of use.",
    image: {
      src: `${base}assets/cs-state-submissions/solution-pdf.png`,
      caption: "Final exported PDF showing only the required information",
      alt: "Final exported PDF showing only the required information",
    },
  },
  results: {
    heading: "Results & Success Metrics",
    body: "With less than a week of real development time, I was able to provide a viable solution to a problem that would have taken weeks to build out in traditional Agile workflows.  Ultimately we provided a timely response to what looked like an impossible deadline and inevitably secured $4M in ARR, and $2M in expansion opportunity.  Just two months later, I was able to port this tool over for use with on different state submission with slightly different criteria.",
  },
  learnings: {
    heading: "Learnings",
    body: "While not something I would release for commercial use, the ability to spin up an idea to service a specific need, and deploy it in a matter of days was incredible.  Internal tooling like this in general pays for itself in long-term efficiency but it is always a hard sell for the initial investment.  Removing the cost and time of an engineering resource and rapidly building out tooling in an afternoon sets a new precedent for what can be done.",
  },
} as const;

/** Min-heights for scroll-reveal — estimated from Figma cs-state-submission expanded. */
export const CS_STATE_SUBMISSION_REVEAL_HEIGHTS = [420, 520, 280, 650, 920, 420] as const;
