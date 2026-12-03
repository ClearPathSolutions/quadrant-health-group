import styles from "./CorrespondenceDisclaimer.module.css";

/* Electronic communications & formal correspondence disclaimer.
   Approved legal text: keep it verbatim and in this one place. It renders in
   the footer (compact small print) and on /contact (full notice). */
export const DISCLAIMER_HEADING =
  "Electronic Communications & Formal Correspondence Disclaimer";

export const DISCLAIMER_PARAGRAPHS = [
  "General email addresses, website contact forms, and electronic inquiry submissions are provided as a convenience for general informational purposes. Submission of an inquiry, question, complaint, or other correspondence through these channels does not guarantee acknowledgment, a response, or resolution, nor does it independently establish an obligation for the organization to respond.",
  "Individuals wishing to submit a formal complaint, grievance, request, or other official correspondence are encouraged to submit written documentation via U.S. mail, preferably certified mail, to the physical address of the respective facility or its designated corporate office, addressed to Administration with attention to Michael Zornberg.",
  "Electronic communication channels are not intended for emergencies, urgent clinical concerns, or the transmission of confidential or sensitive patient information.",
  "Nothing in this disclaimer is intended to limit or waive any patient rights, employment rights, established grievance procedures, or obligations of the organization under applicable state or federal laws and regulations.",
] as const;

type Props = {
  /** "compact" = footer small print; "full" = readable notice on the contact page. */
  variant?: "compact" | "full";
  /** Heading level that fits the surrounding outline. */
  headingLevel?: 2 | 3 | 4;
  className?: string;
};

export default function CorrespondenceDisclaimer({
  variant = "full",
  headingLevel = 3,
  className,
}: Props) {
  const Heading = `h${headingLevel}` as "h2" | "h3" | "h4";
  const headingId = `correspondence-disclaimer-${variant}`;
  return (
    <aside
      aria-labelledby={headingId}
      className={[styles[variant], className].filter(Boolean).join(" ")}
    >
      <Heading id={headingId} className={styles.heading}>
        {DISCLAIMER_HEADING}
      </Heading>
      {DISCLAIMER_PARAGRAPHS.map((p) => (
        <p key={p.slice(0, 32)} className={styles.text}>
          {p}
        </p>
      ))}
    </aside>
  );
}
