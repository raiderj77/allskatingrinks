export const metadata = {
  title: "Disclosure - All Skating Rinks",
  description:
    "How All Skating Rinks is funded, how listings are compiled, and what we do and do not accept from listed businesses.",
};

export default function DisclosurePage() {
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
            Disclosure
          </h1>
        </div>
      </section>

      <section style={{ padding: "2rem 1rem" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", lineHeight: "1.8" }}>
          <p style={{ color: "#666", fontStyle: "italic" }}>
            Last updated: December 2, 2026
          </p>

          <h2 style={{ fontSize: "1.3rem", color: "#003d99", marginTop: "1.5rem", fontWeight: "bold" }}>
            How listings get on this site
          </h2>
          <p>
            All Skating Rinks is a directory compiled from publicly available
            sources, such as rink websites and public listings. No rink or
            business pays to be listed, ranked, featured, or removed on this
            site, and listing order is not for sale. If a listing is wrong,
            anyone can ask for a correction through our contact page; factual
            corrections are free and are not conditioned on any payment or
            business relationship.
          </p>

          <h2 style={{ fontSize: "1.3rem", color: "#003d99", marginTop: "1.5rem", fontWeight: "bold" }}>
            Affiliate links and advertising
          </h2>
          <p>
            As of the date above, this site carries no affiliate links and
            runs no advertising network. Google AdSense and Microsoft Clarity
            are not enabled. Advertising or affiliate links will not be added
            to bulk legacy pages; if monetization is ever tested on manually
            reviewed pages, the links will be identified as advertising or
            affiliate links on the page itself, and this disclosure will be
            updated before or when that test starts.
          </p>

          <h2 style={{ fontSize: "1.3rem", color: "#003d99", marginTop: "1.5rem", fontWeight: "bold" }}>
            Analytics
          </h2>
          <p>
            We measure visits with two tools, described fully in our{" "}
            <a href="/cookies">Cookie Policy</a> and{" "}
            <a href="/privacy">Privacy Policy</a>. Umami, a self-hosted
            analytics tool that sets no cookies, counts page views in
            aggregate on every visit. Google Analytics (GA4) loads only
            after you accept through the consent control shown on this site;
            if you decline, it never loads. We do not sell personal data, and
            neither tool is used to build advertising profiles.
          </p>

          <h2 style={{ fontSize: "1.3rem", color: "#003d99", marginTop: "1.5rem", fontWeight: "bold" }}>
            Accuracy
          </h2>
          <p>
            Rink details such as hours, prices, and amenities change often
            and can be out of date between our checks. Always confirm with
            the rink before you travel. Directory information is provided as
            a starting point, not a guarantee.
          </p>

          <h2 style={{ fontSize: "1.3rem", color: "#003d99", marginTop: "1.5rem", fontWeight: "bold" }}>
            Contact
          </h2>
          <p>
            Questions about this disclosure, or a correction to a listing,
            can be sent through our <a href="/contact">contact page</a> or
            to privacy@allskatingrinks.com.
          </p>
        </div>
      </section>
    </main>
  );
}
