import { Sun, BarChart3, Zap, Users, Droplet, Gauge } from "lucide-react";
import ServicesCarousel from "@/components/ServicesCarousel";

const Services = () => {
  const solarServices = [
    {
      icon: Sun,
      title: "Rooftop Solar Design & Engineering",
      description: "Complete site analysis, load calculation, and optimized solar plant design for maximum efficiency.",
    },
    {
      icon: BarChart3,
      title: "Energy Audits & Feasibility Analysis",
      description: "Detailed energy consumption study and financial viability assessment for solar projects.",
    },
    {
      icon: Zap,
      title: "Solar Power Installation Support",
      description: "End-to-end execution support including EPC coordination and vendor management.",
    },
    {
      icon: Users,
      title: "Renewable Energy Consultancy",
      description: "Professional advisory services for institutions, industries, and commercial clients.",
    },
  ];

  const pumpServices = [
    {
      icon: Droplet,
      title: "Submersible Pumps",
      items: ["Sewage Pump", "Slurry Pump", "Dewatering Pump"],
    },
    {
      icon: Gauge,
      title: "Centrifugal Pumps",
      items: ["Engine Pump", "Pulp & Paper Stock Pump", "Chemical Process Pump"],
    },
  ];

  return (
    <section id="services" className="section-padding bg-background">
      <div className="container-custom mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-3">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Comprehensive Solar Energy Solutions
          </h2>
          <p className="text-muted-foreground">
            From solar power engineering to pumping solutions, we provide end-to-end technical services for your energy needs.
          </p>
        </div>

        {/* Solar Services Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {solarServices.map((service, index) => (
            <div
              key={index}
              className="group bg-card p-8 rounded-2xl shadow-soft border border-border hover:border-primary/30 card-hover"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-primary to-primary/70 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="h-7 w-7 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-heading font-bold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground">{service.description}</p>
            </div>
          ))}
        </div>
        
        <ServicesCarousel />
      

        {/* Pump Solutions */}
        <div className="bg-primary/5 rounded-3xl p-8 md:p-12">
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-3">
              Pump Supply & Complete Solutions
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              PCS Engineering specializes in supply, installation support, and complete solution delivery for industrial and infrastructure pumps.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {pumpServices.map((category, index) => (
              <div
                key={index}
                className="bg-card rounded-2xl p-6 shadow-soft"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                    <category.icon className="h-6 w-6 text-accent" />
                  </div>
                  <h4 className="text-lg font-heading font-bold text-foreground">
                    {category.title}
                  </h4>
                </div>
                <ul className="space-y-2">
                  {category.items.map((item, itemIndex) => (
                    <li
                      key={itemIndex}
                      className="flex items-center gap-2 text-muted-foreground"
                    >
                      <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
