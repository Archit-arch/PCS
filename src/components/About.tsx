import { CheckCircle, Leaf, Settings, Users, Droplet } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Settings,
      title: "Solar Design & Engineering",
      description: "Specialized in comprehensive solar design and technical consultancy services.",
    },
    {
      icon: Leaf,
      title: "Sustainability Focus",
      description: "Solutions focused on efficiency, reliability, and environmental sustainability.",
    },
    {
      icon: Users,
      title: "Industry Partnerships",
      description: "Partnering with industries, institutions, and infrastructure projects.",
    },
    {
      icon: Droplet,
      title: "Pumping Solutions",
      description: "Specialized in comprehensive pumping solutions and techical support.",
    },
  ];

  const highlights = [
    "Complete site analysis and load calculation",
    "Optimized solar plant design",
    "RESCO and EPC-based solar deployments",
    "Pumping solutions and technical support",
  ];

  return (
    <section id="about" className="section-padding bg-secondary/30">
      <div className="container-custom mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div>
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-3">
              About Us
            </span>  
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
              Engineering Excellence in{" "}
              <span className="text-accent">Renewable Energy</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              PCS Engineering is a solar power engineering & consultancy firm specializing in solar design, engineering, and technical consultancy services. Our solutions focus on efficiency, reliability, and sustainability.
            </p>
            <p className="text-muted-foreground mb-8">
              We partner with industries, institutions, and infrastructure projects to enable clean energy adoption. We also provide pumping solutions, including submersible, dewatering, sewage, slurry, and centrifugal pumps, offering complete technical and solution support.
            </p>

            {/* Highlights */}
            <div className="space-y-3">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                  <span className="text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Feature Cards */}
          <div className="space-y-4">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-card p-6 rounded-xl shadow-card card-hover flex gap-4"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-foreground mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
