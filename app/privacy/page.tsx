import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Privacy Policy | ${SITE.name}`,
  description: `How ${SITE.name} handles the information you submit through this site.`,
  alternates: { canonical: `${SITE.url}/privacy` },
  robots: { index: true, follow: true },
};

const UPDATED = "June 15, 2026";

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <main className="bg-navy">
        {/* Header band */}
        <section className="band-deep relative overflow-hidden bg-navy pb-12 pt-32 text-offwhite md:pt-40">
          <div className="tx-grid absolute inset-0" aria-hidden />
          <div className="relative mx-auto max-w-3xl px-5 md:px-10">
            <p className="mb-4 font-mono text-[0.68rem] uppercase tracking-[0.3em] text-cyan">
              // Privacy
            </p>
            <h1 className="font-display text-[clamp(2.4rem,6vw,4rem)] leading-[0.95]">
              Privacy Policy
            </h1>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-offwhite/60">
              Last updated {UPDATED}
            </p>
          </div>
        </section>

        {/* Body */}
        <section className="bg-offwhite py-16 md:py-24">
          <div className="mx-auto max-w-3xl px-5 md:px-10">
            <div className="flex flex-col gap-10 text-[0.97rem] leading-relaxed text-graphite [&_h2]:font-display [&_h2]:text-2xl [&_h2]:tracking-wide [&_h2]:text-navy [&_a]:text-signal [&_a]:underline-offset-4 hover:[&_a]:underline [&_strong]:text-navy">
              <p>
                {SITE.legalName} (&ldquo;Stack &amp; Signal,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo;) runs
                this website. This policy explains, in plain English, what information we collect when you
                use it and what we do with it. We keep this short because we collect very little.
              </p>

              <div>
                <h2>What we collect</h2>
                <p className="mt-3">
                  The only information we collect is what you choose to type into the contact form:
                  your <strong>name</strong>, <strong>email address</strong>, the <strong>service</strong>{" "}
                  you select, and your <strong>project brief</strong>. We do not run advertising trackers
                  or third-party analytics cookies, and we do not ask for any information beyond those
                  fields.
                </p>
              </div>

              <div>
                <h2>How we use it</h2>
                <p className="mt-3">
                  We use your submission for one purpose: to read your inquiry and reply with a scope and
                  quote. When you submit the form, the details are delivered to our private team
                  notification channel (via a Discord webhook) so the founder sees it and responds. Your
                  email address is used only to reply to you. We do not sell, rent, or share your
                  information with anyone, and we do not add you to any marketing list.
                </p>
              </div>

              <div>
                <h2>Hosting &amp; technical data</h2>
                <p className="mt-3">
                  The site is hosted on Vercel, which — like any web host — processes standard server
                  request data (such as IP address and browser type) to serve pages and protect against
                  abuse. We use your IP address transiently to rate-limit the contact form against spam;
                  it is not stored in a database or used to identify you. See{" "}
                  <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">
                    Vercel&rsquo;s privacy policy
                  </a>{" "}
                  for how the hosting platform handles infrastructure data.
                </p>
              </div>

              <div>
                <h2>Data retention</h2>
                <p className="mt-3">
                  Inquiry messages live in our team notification channel and email. We keep them as long
                  as needed to respond to you and to maintain a record of the engagement. You can ask us
                  to delete your inquiry at any time.
                </p>
              </div>

              <div>
                <h2>Your choices</h2>
                <p className="mt-3">
                  To access, correct, or delete anything you&rsquo;ve sent us, just email{" "}
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a> and we&rsquo;ll take care of it. Since
                  we don&rsquo;t set tracking cookies, there&rsquo;s nothing to opt out of on that front.
                </p>
              </div>

              <div>
                <h2>Changes</h2>
                <p className="mt-3">
                  If this policy changes, we&rsquo;ll update the date at the top of this page. Questions?
                  Reach the founder directly at{" "}
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
