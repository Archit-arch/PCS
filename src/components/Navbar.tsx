import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.jpg";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#about", label: "About Us" },
    { href: "#services", label: "Services" },
    { href: "#mission", label: "Mission & Vision" },
    { href: "#leadership", label: "Leadership" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
  ${
    isScrolled
      ? "bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 shadow-lg"
      : "bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700"
  }`}
    >
      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-28">
          {/* Logo */}
          <a href="#" className="flex items-center">
            <img
              src={logo}
              alt="PCS Engineering"
              className="h-24 w-auto object-contain"
            />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-12">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-lg font-bold text-white hover:text-yellow-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Phone + CTA */}
          <div className="hidden lg:flex items-center gap-6">
            <a
              href="tel:0120-4355838"
              className="flex items-center gap-2 text-white font-bold text-lg"
            >
              <Phone className="h-5 w-5" />
              0120-4355838
            </a>

            <Button
              asChild
              className="bg-yellow-400 text-blue-900 font-bold px-6 py-3 text-lg hover:bg-yellow-300"
            >
              <a href="#contact">Get Quote</a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
          </button>
        </div>
      </div>

      {/* 🔥 BLUE DIVIDER */}
      <div className="w-full h-3 bg-blue-100"></div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-blue-900 shadow-lg">
          <div className="flex flex-col gap-4 px-6 py-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-lg font-bold text-white hover:text-yellow-400"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}

            <div className="pt-4 border-t border-blue-700">
              <Button
                className="w-full bg-yellow-400 text-blue-900 font-bold text-lg"
                asChild
              >
                <a href="#contact">Get Quote</a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
