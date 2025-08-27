import React from 'react';
import { Link } from 'react-router-dom';
import { Shield } from 'lucide-react';
import EcoFuelLogo from '@/components/EcoFuelLogo';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted border-t">
      {/* Official Authorization Banner */}
      <div className="bg-primary text-white py-6">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center mb-2">
            <Shield className="h-5 w-5 text-accent mr-2" />
            <h3 className="text-lg font-semibold">Official Authorization</h3>
          </div>
          <p className="text-white/90 mb-2">This website and business operations are officially issued by:</p>
          <p className="text-accent font-semibold text-lg">Hetal Shah, Managing Director</p>
          <p className="text-white/90">EcoFuel Additive LLC, Phoenix, AZ, USA</p>
          <p className="text-white/80 mt-2">Authorized Dealer & Distributor | EN590 Diesel 10 ppm | Mexico Origin</p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="py-6 bg-white dark:bg-background border-t border-gray-200 dark:border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2">
              <EcoFuelLogo size="sm" showText={false} />
              <span className="text-muted-foreground">
                © {currentYear} EcoFuel Additive LLC. All rights reserved.
              </span>
            </div>
            <div className="flex items-center space-x-6">
              <Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Home</Link>
              <Link to="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">About</Link>
              <Link to="/services" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Products</Link>
              <Link to="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Contact</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;