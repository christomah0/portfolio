import Footer from "@/components/footer";
import Header from "@/components/header";
import Main from "@/components/main";
import { PageViewTracker } from "@/components/page-view-tracker";
import { siteConfig, siteUrl } from "@/lib/site";

// Structured data so search engines and AI assistants can identify who this site is about.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  givenName: "Jean Christophe",
  familyName: "Mahalomba",
  jobTitle: siteConfig.jobTitles,
  description: siteConfig.description,
  url: siteUrl,
  image: `${siteUrl}${siteConfig.image}`,
  email: `mailto:${siteConfig.email}`,
  knowsAbout: siteConfig.skills,
  sameAs: siteConfig.sameAs,
};

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <PageViewTracker />
      <Header />
      <Main />
      <Footer />
    </div>
  )
}
