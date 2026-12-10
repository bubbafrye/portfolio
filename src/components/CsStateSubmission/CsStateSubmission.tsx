import {
  CS_STATE_SUBMISSION_REVEAL_HEIGHTS,
  csStateSubmissionCaseStudy,
} from "../../content/csStateSubmissionCaseStudy";
import { CsDualInset, CsOverview, CsPanel, CsSection, type RevealFn } from "../CsPanel";
import blockStyles from "../CsPanel/CsBlocks.module.css";
import styles from "./CsStateSubmission.module.css";

type CsStateSubmissionProps = {
  expanded: boolean;
  collapsing: boolean;
  skipSwapTransition?: boolean;
  onClose: () => void;
  onCollapseComplete: () => void;
  onBackToTop?: () => void;
};

export function CsStateSubmission({
  expanded,
  collapsing,
  skipSwapTransition,
  onClose,
  onCollapseComplete,
  onBackToTop,
}: CsStateSubmissionProps) {
  const c = csStateSubmissionCaseStudy;

  const renderBody = (reveal: RevealFn) => (
    <>
      {reveal(
        0,
        CS_STATE_SUBMISSION_REVEAL_HEIGHTS[0],
        <CsSection heading={c.challenge.heading}>
          <p>
            <span className={blockStyles.label}>Problem Statement:</span>
          </p>
          <ul>
            <li>{c.challenge.problemStatement}</li>
          </ul>
          <p>
            <span className={blockStyles.label}>Goals & Objectives:</span>
          </p>
          <ul>
            {c.challenge.goals.map((goal) => (
              <li key={goal}>{goal}</li>
            ))}
          </ul>
          <p>
            <span className={blockStyles.label}>Constraints:</span>
          </p>
          <ul>
            {c.challenge.constraints.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </CsSection>,
      )}
      {reveal(
        1,
        CS_STATE_SUBMISSION_REVEAL_HEIGHTS[1],
        <CsSection heading={c.research.heading}>
          <div className={blockStyles.researchRow}>
            <div className={blockStyles.researchCopy}>
              <p>
                <span className={blockStyles.label}>Methodology:</span>
              </p>
              <ul>
                {c.research.methodology.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p>
                <span className={blockStyles.label}>Key Findings:</span>
              </p>
              <ul>
                {c.research.findings.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <figure className={styles.researchMedia}>
              <img src={c.research.image.src} alt="" />
              <figcaption className={styles.researchCaption}>{c.research.image.caption}</figcaption>
            </figure>
          </div>
        </CsSection>,
      )}
      {reveal(
        2,
        CS_STATE_SUBMISSION_REVEAL_HEIGHTS[2],
        <CsSection heading={c.user.heading}>
          <p>
            <span className={blockStyles.label}>Target Audience:</span>
          </p>
          <ul>
            <li>{c.user.audience}</li>
          </ul>
          <p>
            <span className={blockStyles.label}>Problem to be Solved:</span>
          </p>
          <ul>
            <li>{c.user.problem}</li>
          </ul>
        </CsSection>,
      )}
      {reveal(
        3,
        CS_STATE_SUBMISSION_REVEAL_HEIGHTS[3],
        <CsSection heading={c.process.heading}>
          <p className={blockStyles.subheading}>Ideation</p>
          <ul>
            <li>{c.process.ideation}</li>
          </ul>
          <div className={blockStyles.processSplit}>
            <div className={blockStyles.processSplitCopy}>
              <p className={blockStyles.subheading}>Execution:</p>
              <ul>
                {c.process.executionBullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <figure className={styles.processMedia}>
              <img src={c.process.prototype.src} alt="" />
              <figcaption>{c.process.prototype.caption}</figcaption>
            </figure>
          </div>
        </CsSection>,
      )}
      {reveal(
        4,
        CS_STATE_SUBMISSION_REVEAL_HEIGHTS[4],
        <CsSection heading={c.solution.heading}>
          <div className={blockStyles.solutionRowEqual}>
            <div className={blockStyles.solutionText}>
              <p>{c.solution.intro}</p>
              <ul>
                {c.solution.bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className={blockStyles.subheading}>Collaboration:</p>
              <ul>
                <li>{c.solution.collaboration}</li>
              </ul>
            </div>
            <figure className={styles.solutionFigure}>
              <img src={c.solution.image.src} alt={c.solution.image.alt} />
              <figcaption>{c.solution.image.caption}</figcaption>
            </figure>
          </div>
        </CsSection>,
      )}
      {reveal(
        5,
        CS_STATE_SUBMISSION_REVEAL_HEIGHTS[5],
        <CsDualInset
          left={{ heading: c.results.heading, body: c.results.body }}
          right={{ heading: c.learnings.heading, body: c.learnings.body }}
        />,
      )}
    </>
  );

  return (
    <CsPanel
      id={c.id}
      expanded={expanded}
      collapsing={collapsing}
      skipSwapTransition={skipSwapTransition}
      revealHeights={CS_STATE_SUBMISSION_REVEAL_HEIGHTS}
      onCollapseComplete={onCollapseComplete}
      onBackToTop={onBackToTop}
      overview={
        <CsOverview
          title={c.overview.title}
          heroImage={c.heroImage}
          heroImageAlt={c.heroImageAlt}
          meta={c.overview.meta}
          onClose={onClose}
        />
      }
      renderBody={renderBody}
    />
  );
}
