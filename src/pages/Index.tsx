import ContactForm from "@/components/ContactForm";
import heroBgVideo from "@/assets/hero-bg.mp4";

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Video Background with saturation filter */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover saturate-[1.3] brightness-105 contrast-105 hue-rotate-[10deg]"
        >
          <source src={heroBgVideo} type="video/mp4" />
        </video>
        {/* Gradient overlay for brand colors */}
        <div className="absolute inset-0 bg-gradient-to-br from-beige/80 via-background/70 to-purple/20 backdrop-blur-[2px]" />
      </div>

      {/* Background gradient effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-[1]">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple/25 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-96 h-96 bg-blue/15 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-primary/20 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 min-h-screen flex items-center">
        <div className="container mx-auto px-6 py-12 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left Column - Message */}
            <div className="space-y-8">
              <div className="space-y-6">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  Let us{" "}
                  <span className="text-gradient">streamline</span>{" "}
                  your workflow
                </h1>
                <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
                  So you can focus on what matters most to your business.
                </p>
              </div>

              <div className="pt-4">
                <p className="text-lg text-foreground/80 flex items-center gap-3">
                  <span className="inline-block w-2 h-2 rounded-full bg-primary animate-pulse-glow" />
                  Book a free call to see how we can help you.
                </p>
              </div>

              {/* Trust indicators */}
              <div className="pt-8 border-t border-border/50">
                <p className="text-sm text-muted-foreground mb-4">Trusted by innovative teams</p>
                <div className="flex items-center gap-8 text-muted-foreground/50">
                  <span className="text-2xl font-bold">500+</span>
                  <span className="text-sm">Companies<br />Transformed</span>
                  <span className="text-2xl font-bold">98%</span>
                  <span className="text-sm">Client<br />Satisfaction</span>
                </div>
              </div>
            </div>

            {/* Right Column - Form */}
            <div className="glass-card rounded-2xl p-8 lg:p-10 glow-effect">
              <div className="mb-8">
                <h2 className="text-2xl font-semibold mb-2">Get Started Today</h2>
                <p className="text-muted-foreground">
                  Fill out the form and we'll reach out within 24 hours.
                </p>
              </div>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
