export const metadata = {
  title: "Cookie Policy - All Skating Rinks",
  description:
    "What cookies and similar storage All Skating Rinks uses: cookie-free Umami analytics, consent-gated Google Analytics, and how to control both.",
};

export default function CookiesPage() {
  return (
    <main style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>
      <section
        style={{
          backgroundColor: "#003d99",
          color: "#ffffff",
          padding: "2rem 1rem",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem", fontWeight: "bold" }}>
            Cookie Policy
          </h1>
        </div>
      </section>

      <section style={{ padding: "2rem 1rem" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", lineHeight: "1.8" }}>
          <p style={{ color: "#666", fontStyle: "italic" }}>
            Last updated: December 2, 2026
          </p>

          <h2 style={{ fontSize: "1.3rem", color: "#003d99", marginTop: "1.5rem", fontWeight: "bold" }}>
            The short version
          </h2>
          <p>
            This site uses one analytics tool that sets no cookies at all,
            and one that sets cookies only if you say yes. There are no
            advertising cookies. The details below match what the site
            actually runs today; our <a href="/privacy">Privacy Policy</a>{" "}
            covers the wider picture.
          </p>

          <h2 style={{ fontSize: "1.3rem", color: "#003d99", marginTop: "1.5rem", fontWeight: "bold" }}>
            Umami analytics (no cookies)
          </h2>
          <p>
            Every page loads Umami, a self-hosted analytics tool on our own
            infrastructure. Umami sets no cookies and uses no browser local
            storage. It records aggregate visit data such as the page
            viewed, the referring site, browser and device type, screen
            size, language, and approximate region derived from your IP
            address; the IP address itself is not stored. Because Umami
            sets no cookies and collects no cross-site identifiers, it runs
            without a consent prompt.
          </p>

          <h2 style={{ fontSize: "1.3rem", color: "#003d99", marginTop: "1.5rem", fontWeight: "bold" }}>
            Google Analytics (only with your consent)
          </h2>
          <p>
            Google Analytics (GA4) does not load, and sets no cookies,
            until you accept through the consent control shown on this
            site. If you decline, or have not chosen, it never loads.
            Global Privacy Control and Do Not Track signals are treated as
            a decline. When GA4 runs after an acceptance, Google sets
            first-party cookies (such as _ga and a session identifier
            cookie) to distinguish visitors and sessions and to measure
            pages visited, approximate location, and device and browser
            information. Advertising features, ad personalization, and
            Google signals are off.
          </p>

          <h2 style={{ fontSize: "1.3rem", color: "#003d99", marginTop: "1.5rem", fontWeight: "bold" }}>
            Your consent choice itself
          </h2>
          <p>
            The site remembers your analytics choice in your browser's
            local storage (a single stored value, not a cookie) so it does
            not ask on every page. You can change or withdraw your choice
            at any time using the Privacy choices control shown on every
            page; withdrawing stops further GA4 collection and clears the
            analytics cookies we are able to clear.
          </p>

          <h2 style={{ fontSize: "1.3rem", color: "#003d99", marginTop: "1.5rem", fontWeight: "bold" }}>
            What we do not use
          </h2>
          <ul style={{ color: "#555" }}>
            <li>No advertising or retargeting cookies; Google AdSense is not enabled.</li>
            <li>No Microsoft Clarity or session-replay tools.</li>
            <li>No social-media tracking pixels.</li>
            <li>No sale of personal data, and no sharing for targeted advertising.</li>
          </ul>

          <h2 style={{ fontSize: "1.3rem", color: "#003d99", marginTop: "1.5rem", fontWeight: "bold" }}>
            Contact
          </h2>
          <p>
            Questions about cookies or analytics on this site can be sent
            to privacy@allskatingrinks.com.
          </p>
        </div>
      </section>
    </main>
  );
}
