import { ArrowRight, Sun, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-solar.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Solar panels on industrial rooftop"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/40" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-32 h-32 bg-accent/20 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-40 left-20 w-48 h-48 bg-accent/10 rounded-full blur-3xl animate-pulse-slow delay-200" />

      {/* Content */}
      <div className="container-custom mx-auto px-4 md:px-8 relative z-10 pt-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-accent/20 backdrop-blur-sm border border-accent/30 text-primary-foreground px-4 py-2 rounded-full mb-6 animate-fade-up">
            <Sun className="h-4 w-4 text-accent" />
            <span className="text-sm font-medium">Powering Next Gen</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-primary-foreground leading-tight mb-6 animate-fade-up delay-100">
            Solar Power Engineering
            <span className="block text-accent">&amp; Consultancy</span>
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-2xl animate-fade-up delay-200">
            PCS Engineering delivers high-quality solar design, engineering, and technical consultancy services focused on efficiency, reliability, and sustainability.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up delay-300">
            <Button size="lg" variant="accent" asChild>
              <a href="#services">
                Explore Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-primary-foreground/50 bg-transparent text-primary-foreground hover:bg-primary-foreground/20 hover:border-primary-foreground" asChild>
              <a href="#contact">Contact Us</a>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-12 pt-8 border-t border-primary-foreground/20 animate-fade-up delay-400">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Zap className="h-5 w-5 text-accent" />
                <span className="text-2xl md:text-3xl font-bold text-primary-foreground">100+</span>
              </div>
              <p className="text-sm text-primary-foreground/70">Projects Delivered</p>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Sun className="h-5 w-5 text-accent" />
                <span className="text-2xl md:text-3xl font-bold text-primary-foreground">MW+</span>
              </div>
              <p className="text-sm text-primary-foreground/70">Solar Capacity Designed</p>
            </div>
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-2xl md:text-3xl font-bold text-primary-foreground">Pan India</span>
              </div>
              <p className="text-sm text-primary-foreground/70">Service Coverage</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-6 h-10 border-2 border-primary-foreground/40 rounded-full flex justify-center">
          <div className="w-1.5 h-3 bg-primary-foreground/60 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
