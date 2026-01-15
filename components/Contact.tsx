import Script from "next/script";

const Contact = () => {
  
  return (
    <>
      <Script
        src="https://js-na2.hsforms.net/forms/embed/242415351.js"
        strategy="afterInteractive"
      />
      <section id="contact" className="py-24 scroll-mt-20">
        <div className="container mx-auto px-6">
          <div className="mb-12">
            <div className="inline-block">
              <span className="text-accent font-semibold">Contact</span>
              <span className="text-muted-foreground ml-2">/ Let&apos;s connect</span>
            </div>
            <div className="h-px bg-border mt-4" />
          </div>
          
          <div className="max-w-3xl mx-auto">
            <div className="text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to transform your idea into <span className="gradient-text">reality?</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-12">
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
    </>
  );
};

export default Contact;
