import { Heart, Award, Sparkles } from "lucide-react";

const WomenLeadership = () => {
  const pillars = [
    {
      icon: Award,
      title: "Women-Led Leadership",
      description: "Strategic, technical, and operational leadership driven by women.",
    },
    {
      icon: Heart,
      title: "Commitment to Inclusion",
      description: "Equal opportunities and growth across all roles.",
    },
    {
      icon: Sparkles,
      title: "Inspiring Future Engineers",
      description: "Encouraging women to enter renewable energy careers.",
    },
  ];

  return (
    <section id="leadership" className="section-padding bg-background relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary rounded-full blur-3xl" />
      </div>

      <div className="container-custom mx-auto relative">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full mb-6">
            <Heart className="h-4 w-4" />
            <span className="text-sm font-semibold">Women Empowerment</span>
          </div>

          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
            Women Empowerment & Leadership
          </h2>
          
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
            PCS Engineering is a women-led organization with all three directors being women, actively promoting leadership, inclusion, and equal opportunities in the renewable energy sector.
          </p>

          {/* Pillars */}
          <div className="grid md:grid-cols-3 gap-6">
            {pillars.map((pillar, index) => (
              <div
                key={index}
                className="bg-card rounded-2xl p-6 shadow-soft border border-border card-hover"
              >
                <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <pillar.icon className="h-7 w-7 text-accent" />
                </div>
                <h3 className="font-heading font-bold text-foreground mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-muted-foreground">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WomenLeadership;
