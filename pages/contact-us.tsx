import { GetStaticProps } from "next";
import Head from "next/head";
import Script from "next/script";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export const getStaticProps: GetStaticProps = async () => {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://mythmvp.com";
  return {
    props: {
      siteUrl,
    },
    revalidate: 3600, // Revalidate every hour
  };
};

interface ContactUsPageProps {
  siteUrl: string;
}

export default function ContactUsPage({ siteUrl }: ContactUsPageProps) {
  return (
    <>
      <Head>
        <title>Contact Us - Myth MVP | Let&apos;s Build Together</title>
        <meta
          name="description"
          content="Ready to transform your idea into reality? Get in touch with Myth MVP and let's build the future together."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link
          rel="icon"
          href="/cropped-myth-mvp-logomark-270x270.png"
          type="image/png"
        />
        <meta property="og:title" content="Contact Us - Myth MVP" />
        <meta
          property="og:description"
          content="Ready to transform your idea into reality? Get in touch with Myth MVP."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:image"
          content={`${siteUrl}/cropped-myth-mvp-logomark-270x270.png`}
        />
        <meta property="og:image:width" content="270" />
        <meta property="og:image:height" content="270" />
        <meta name="twitter:card" content="summary" />
        <meta
          name="twitter:image"
          content={`${siteUrl}/cropped-myth-mvp-logomark-270x270.png`}
        />
        <link
          rel="apple-touch-icon"
          href="/cropped-myth-mvp-logomark-270x270.png"
        />
      </Head>
      <Script
        src="https://js-na2.hsforms.net/forms/embed/242415351.js"
        strategy="afterInteractive"
      />
      <div className="min-h-screen">
        <Navigation />
        <section className="py-24 scroll-mt-20">
          <div className="container mx-auto px-6">
            <div className="mb-12">
              <div className="inline-block">
                <span className="text-accent font-semibold">Contact</span>
                <span className="text-muted-foreground ml-2">
                  / Let&apos;s connect
                </span>
              </div>
              <div className="h-px bg-border mt-4" />
            </div>

            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold mb-6">
                  Ready to transform your idea into{" "}
                  <span className="gradient-text">reality?</span>
                </h1>
                <p className="text-lg text-muted-foreground">
                  Reach out and let&apos;s build the future together!
                </p>
              </div>

              <div className="bg-card border border-border rounded-lg p-8 shadow-sm">
                <div
                  className="hs-form-frame"
                  data-region="na2"
                  data-form-id="fc570c2a-b02c-4645-9fec-1af8d1858195"
                  data-portal-id="242415351"
                />
              </div>
            </div>
          </div>
        </section>
        <Footer />
      </div>
    </>
  );
}
