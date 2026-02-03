import { Sun } from "lucide-react";
import logo from "@/assets/logo.jpg";

const Footer = () => {
  const quickLinks = [
    { href: "#about", label: "About Us" },
    { href: "#services", label: "Services" },
    { href: "#mission", label: "Mission & Vision" },
    { href: "#leadership", label: "Leadership" },
    { href: "#contact", label: "Contact" },
  ];

  const services = [
    "Solar Design & Engineering",
    "Energy Audits",
    "Installation Support",
    "Renewable Consultancy",
    "Pump Solutions",
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-custom mx-auto px-4 md:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <img src={logo} alt="PCS Engineering" className="h-16 w-auto mb-4 rounded-lg bg-white p-2" />
            <p className="text-primary-foreground/80 text-sm mb-4">
              Solar Power Engineering & Consultancy firm specializing in clean energy solutions.
            </p>
            <div className="flex items-center gap-2 text-accent">
              <Sun className="h-4 w-4" />
              <span className="text-sm font-medium">Powering Next Gen</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-accent transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Services</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service} className="text-primary-foreground/70 text-sm">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Contact</h4>
            <div className="space-y-3 text-sm text-primary-foreground/70">
              <p>
                <strong className="text-primary-foreground">Phone:</strong>
                <br />
                0120-4355838
              </p>
              <p>
                <strong className="text-primary-foreground">Address:</strong>
                <br />
                C-84, Sector-2, Noida – 201301
                <br />
                Delhi NCR, India
              </p>
              <p>
                <strong className="text-primary-foreground">Website:</strong>
                <br />
                www.pcsengineering.co.in
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-primary-foreground/60">
            © {new Date().getFullYear()} PCS Engineering. All rights reserved.
            
          </p>
          <p>Developed by Archit</p>
          <p className="text-sm text-primary-foreground/60">
            Designed for a sustainable future
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
