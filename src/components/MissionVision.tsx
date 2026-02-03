import { Target, Eye, ArrowUpRight } from "lucide-react";

const MissionVision = () => {
  return (
    <section id="mission" className="section-padding bg-secondary/30">
      <div className="container-custom mx-auto">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Mission */}
          <div className="bg-card rounded-3xl p-8 md:p-10 shadow-card card-hover relative overflow-hidden group border-4 border-primary/50">
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />
            
            <div className="relative">
              <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-6">
                <Target className="h-8 w-8 text-primary-foreground" />
              </div>
              
              <h3 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-6">
                Our Mission
              </h3>
              
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <ArrowUpRight className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">
                    Support development of large-scale rooftop solar projects through high-quality engineering and consultancy.
                  </span>
                </li>
                <li className="flex gap-3">
                  <ArrowUpRight className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">
                    Actively contribute to RESCO and EPC-based solar deployments across institutions and industries.
                  </span>
                </li>
                <li className="flex gap-3">
                  <ArrowUpRight className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">
                    Deliver accurate, scalable, and future-ready renewable energy design and advisory services.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Vision */}
          <div className="bg-gradient-to-br from-primary to-primary/80 rounded-3xl p-8 md:p-10 shadow-elevated card-hover relative overflow-hidden group border-4 border-secondary/50">
            <div className="absolute top-0 right-0 w-48 h-48 bg-accent/10 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />
            
            <div className="relative">
              <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mb-6">
                <Eye className="h-8 w-8 text-accent-foreground" />
              </div>
              
              <h3 className="text-2xl md:text-3xl font-heading font-bold text-primary-foreground mb-6">
                Our Vision
              </h3>
              
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <ArrowUpRight className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-primary-foreground/90">
                    Become a trusted solar engineering and consultancy firm enabling clean energy transition across commercial, institutional, and public sectors.
                  </span>
                </li>
                <li className="flex gap-3">
                  <ArrowUpRight className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-primary-foreground/90">
                    Build a strong foundation of women-led technical leadership driving innovation and sustainability.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;
