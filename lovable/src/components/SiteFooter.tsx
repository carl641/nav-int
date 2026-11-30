import { Link } from "@tanstack/react-router";
import { Phone, MapPin } from "lucide-react";
import niFullLogo from "@/assets/Navigator_International_Original_Logo_with_White_Outline.png.asset.json";

export function SiteFooter() {
  return (
    <footer className="bg-card">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-10 items-center pb-8 border-b border-border">
          <div className="flex items-center">
            <img src={niFullLogo.url} alt="Navigator International" className="h-14 w-auto" />
          </div>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full border-2 border-primary flex items-center justify-center text-primary">
              <Phone className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Call Us</div>
              <div className="font-bold">(334) 348-1550</div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full border-2 border-primary flex items-center justify-center text-primary">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Address</div>
              <div className="font-bold">301 Franklin Street SE Huntsville, Alabama 35801</div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8">
          <nav className="flex flex-wrap gap-8 text-sm font-semibold justify-center">
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/domestic-construction">Domestic Construction</Link>
            <Link to="/projects/hill-afb">Projects</Link>
            <Link to="/certifications">Certifications</Link>
            <Link to="/careers">Careers</Link>
            <Link to="/contact">Contact</Link>
            <a
              href="https://navint.sharepoint.us/sites/EmployeePortal"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              Employee Portal
            </a>
          </nav>
          <p className="text-xs text-muted-foreground text-center md:text-right">
            © 2026 <span className="text-foreground font-bold">Navigator International LLC.</span> All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default SiteFooter;
