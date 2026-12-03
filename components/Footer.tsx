import Link from "next/link";
import Image from "next/image";
import Icon from "./Icon";
import CorrespondenceDisclaimer from "./CorrespondenceDisclaimer";
import { site, locations } from "@/lib/site";
import styles from "./Footer.module.css";

const columns = [
  {
    title: "Get Help",
    links: [
      { label: "Admissions", href: "/admissions" },
      { label: "Get Into Treatment", href: "/admissions/help-for-yourself" },
      { label: "Help for a Loved One", href: "/admissions/help-for-loved-one" },
      { label: "Verify Your Insurance", href: "/admissions/insurance-verification" },
      { label: "Admissions Hotline", href: site.phoneHref },
    ],
  },
  {
    title: "Treatment",
    links: [
      { label: "Levels of Care", href: "/treatment#levels" },
      { label: "What We Treat", href: "/treatment#treat" },
      { label: "Therapy Modalities", href: "/treatment#modalities" },
      { label: "Dual Diagnosis", href: "/treatment#levels" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Meet the Team", href: "/about/meet-the-team" },
      { label: "Our Locations", href: "/locations" },
      { label: "Blog & Resources", href: "/blog" },
      { label: "Careers", href: "/career-center" },
      { label: "FAQs", href: "/about/faq" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

const licensed = locations.filter((l) => l.license);

export default function Footer() {
  // F-11 — was hardcoded to 2026. This is a server component rendered at build
  // time, so there is no hydration mismatch to avoid; a redeploy keeps it current.
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      {/* CTA band */}
      <div className={styles.ctaBand}>
        <div className={`container ${styles.ctaInner}`}>
          <div>
            <h2 className={styles.ctaTitle}>Let healing begin today</h2>
            <p className={styles.ctaText}>
              A caring admissions specialist is ready to talk — confidentially,
              with no obligation. Your next chapter can start right now.
            </p>
          </div>
          <div className="btn-group">
            <a href={site.phoneHref} className="btn btn-white btn-lg" suppressHydrationWarning>
              <Icon name="phone" size={19} />
              Call {site.phone}
            </a>
            <Link href="/admissions/insurance-verification" className="btn btn-outline-white btn-lg">
              Verify Insurance
            </Link>
          </div>
        </div>
      </div>

      <div className={`container ${styles.main}`}>
        <div className={styles.brandCol}>
          {/* CR-05 — client asked for the horizontal lockup here. It also spells
              out "HEALTH GROUP" beside the wordmark, which serves CR-01. */}
          <Image
            src="/images/logo-white-horizontal.png"
            alt={site.name}
            /* 2x the rendered box (52px tall, ratio 3.64 => ~190px wide), not
               the file's intrinsic 900x247 — see the note in Header.tsx. */
            width={384}
            height={105}
            className={styles.logo}
          />
          <p className={styles.blurb}>
            A nationwide network of luxury, accredited addiction and mental
            health treatment centers delivering personalized, evidence-based care.
          </p>
          <div className={styles.social}>
            <a href={site.social.facebook} aria-label="Facebook" target="_blank" rel="noopener noreferrer">
              <Icon name="facebook" size={20} />
              <span className="sr-only">Facebook</span>
            </a>
            <a href={site.social.instagram} aria-label="Instagram" target="_blank" rel="noopener noreferrer">
              <Icon name="instagram" size={20} />
              <span className="sr-only">Instagram</span>
            </a>
            <a href={site.social.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
              <Icon name="linkedin" size={20} />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a href={site.social.youtube} aria-label="YouTube" target="_blank" rel="noopener noreferrer">
              <Icon name="youtube" size={20} />
              <span className="sr-only">YouTube</span>
            </a>
          </div>
          {/* LegitScript certification seal — markup as issued by LegitScript.
              Must stay a plain <img> hotlinked from static.legitscript.com. */}
          <a
            href="https://www.legitscript.com/websites/?checker_keywords=quadranthealthgroup.com"
            target="_blank"
            rel="noopener"
            title="Verify LegitScript Approval for www.quadranthealthgroup.com"
            style={{ display: "inline-block", marginTop: "1.5rem" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://static.legitscript.com/seals/45088871.png"
              alt="Verify Approval for www.quadranthealthgroup.com"
              width={73}
              height={79}
            />
          </a>
        </div>

        <div className={styles.linkCols}>
          {columns.map((col) => (
            <div key={col.title} className={styles.linkCol}>
              <h3 className={styles.colTitle}>{col.title}</h3>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className={styles.linkCol}>
            <h3 className={styles.colTitle}>Contact</h3>
            <ul className={styles.contact}>
              <li>
                <Icon name="phone" size={17} />
                <a href={site.phoneHref} suppressHydrationWarning>{site.phone}</a>
              </li>
              <li>
                <Icon name="mail" size={17} />
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <Icon name="pin" size={17} />
                <span>
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Sits directly under the Contact column (info@ email / address). */}
      <div className={styles.correspondence}>
        <div className="container">
          <CorrespondenceDisclaimer variant="compact" headingLevel={3} />
        </div>
      </div>

      {licensed.length > 0 && (
        <div className={styles.licensing}>
          <div className="container">
            <h3 className={styles.licTitle}>California Facility Licensing</h3>
            <p className={styles.licIntro}>
              Licensed by the{" "}
              <a
                href="https://www.dhcs.ca.gov/"
                target="_blank"
                rel="noopener noreferrer"
              >
                State of California Department of Health Care Services (DHCS)
              </a>
              .
            </p>
            <ul className={styles.licList}>
              {licensed.map((l) => (
                <li key={l.slug}>
                  <span className={styles.licName}>{l.name}</span>
                  <span>DHCS License #{l.license}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <div className={styles.bottom}>
        <div className={`container ${styles.bottomInner}`}>
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <nav className={styles.legal} aria-label="Legal">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/notice-of-privacy-practices">Notice of Privacy Practices</Link>
            <Link href="/sms-terms">SMS Terms</Link>
            <Link href="/editorial-policy">Editorial Policy</Link>
            <Link href="/terms-of-service">Terms of Service</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </div>
        <div className={`container ${styles.disclaimer}`}>
          <p suppressHydrationWarning>
            If you or someone you know is experiencing a medical emergency, call
            911 immediately. For 24/7 free and confidential support, contact the
            SAMHSA National Helpline at 1-800-662-4357.
          </p>
        </div>
      </div>
    </footer>
  );
}
