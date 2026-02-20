import { useState, useEffect } from "react";
import { Menu, X, Phone, ChevronDown, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.jpg";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isPumpOpen, setIsPumpOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#about", label: "About Us" },
    { href: "#mission", label: "Mission & Vision" },
    { href: "#leadership", label: "Leadership" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 shadow-lg"
          : "bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700"
      }`}
    >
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

            {/* Services Dropdown (NO FLICKER) */}
            <div className="relative group">
              <button className="flex items-center gap-1 text-lg font-bold text-white hover:text-yellow-400">
                Services <ChevronDown size={18} />
              </button>

              {/* First Dropdown */}
              <div
                className="absolute left-0 top-full mt-3 w-64 bg-white text-blue-900 rounded shadow-lg 
                              opacity-0 invisible group-hover:opacity-100 
                              group-hover:visible transition-all duration-200"
              >
                <a
                  href="#services"
                  className="block px-4 py-3 hover:bg-blue-100"
                >
                  Solar Services
                </a>

                {/* Pump Services */}
                <div className="relative group/pump">
                  <button className="flex items-center justify-between w-full px-4 py-3 hover:bg-blue-100">
                    Pump Services <ChevronRight size={16} />
                  </button>

                  {/* Nested Dropdown */}
                  <div
                    className="absolute left-full top-0 w-64 bg-white shadow-lg rounded
                                  opacity-0 invisible 
                                  group-hover/pump:opacity-100 
                                  group-hover/pump:visible 
                                  transition-all duration-200"
                  >
                    <Link
                      to="/dewatering"
                      className="block px-4 py-3 hover:bg-blue-100"
                    >
                      Dewatering
                    </Link>

                    <Link
                      to="/sewage"
                      className="block px-4 py-3 hover:bg-blue-100"
                    >
                      Sewage
                    </Link>

                    <Link
                      to="/slurry"
                      className="block px-4 py-3 hover:bg-blue-100"
                    >
                      Slurry
                    </Link>

                    <Link
                      to="/centrifugal"
                      className="block px-4 py-3 hover:bg-blue-100"
                    >
                      Centrifugal Pumps
                    </Link>
                  </div>
                </div>
              </div>
            </div>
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
          >
            {isOpen ? <X size={30} /> : <Menu size={30} />}
          </button>
        </div>
      </div>

      {/* Blue Divider */}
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

            {/* Services Mobile */}
            <div>
              <button
                className="flex items-center justify-between w-full text-lg font-bold text-white"
                onClick={() => setIsServicesOpen(!isServicesOpen)}
              >
                Services <ChevronDown size={18} />
              </button>

              {isServicesOpen && (
                <div className="ml-4 mt-3 flex flex-col gap-3">
                  <a href="#solar" className="text-white">
                    Solar Services
                  </a>

                  <button
                    className="flex items-center justify-between text-white"
                    onClick={() => setIsPumpOpen(!isPumpOpen)}
                  >
                    Pump Services <ChevronRight size={16} />
                  </button>

                  {isPumpOpen && (
                    <div className="ml-4 flex flex-col gap-2">
                      <a href="#dewatering" className="text-white">
                        Dewatering
                      </a>
                      <a href="#sewage" className="text-white">
                        Sewage
                      </a>
                      <a href="#slurry" className="text-white">
                        Slurry
                      </a>
                      <a href="#centrifugal" className="text-white">
                        Centrifugal Pumps
                      </a>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* CTA */}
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
