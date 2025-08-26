import { Rocket, Mail, MessageCircle, Twitter, Linkedin, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Footer = () => {
  const openApplicationForm = () => {
    window.open('https://app.youform.com/forms/g9fwu8sm', '_blank');
  };

  return (
    <footer className="border-t border-border bg-muted/20">
      <div className="container-width section-padding">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-accent rounded-md flex items-center justify-center">
                <Rocket className="w-5 h-5 text-accent-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Startup Accelerator</p>
              </div>
            </div>
            
            <p className="text-muted-foreground leading-relaxed mb-6 max-w-md">
              An intense 6-month program, 100% focused on helping founders execute and launch their startup—faster, smarter, together.
            </p>
            
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center hover:bg-secondary/80 transition-colors cursor-pointer group">
                <Twitter className="w-5 h-5 text-secondary-foreground group-hover:scale-110 transition-transform" />
              </div>
              <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center hover:bg-secondary/80 transition-colors cursor-pointer group">
                <Linkedin className="w-5 h-5 text-secondary-foreground group-hover:scale-110 transition-transform" />
              </div>
              <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center hover:bg-secondary/80 transition-colors cursor-pointer group">
                <Instagram className="w-5 h-5 text-secondary-foreground group-hover:scale-110 transition-transform" />
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-6">Program</h4>
            <ul className="space-y-3">
              <li><a href="#program" className="text-muted-foreground hover:text-foreground transition-colors text-sm">How It Works</a></li>
              <li><a href="#journey" className="text-muted-foreground hover:text-foreground transition-colors text-sm">180-Day Journey</a></li>
              <li><a href="#mentors" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Mentors</a></li>
              <li><a href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Pricing</a></li>
              <li><a href="#faq" className="text-muted-foreground hover:text-foreground transition-colors text-sm">FAQ</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-foreground mb-6">Contact</h4>
            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-accent" />
                <a href="mailto:hello@launch180.com" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                  hello@launch180.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MessageCircle className="w-4 h-4 text-accent" />
                <a href="https://wa.me/919876543210" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                  WhatsApp Support
                </a>
              </div>
            </div>
            
            <Button 
              onClick={openApplicationForm}
              className="bg-accent text-accent-foreground hover:bg-accent/90 font-medium text-sm"
            >
              Apply Now
            </Button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-muted-foreground text-sm">
              © 2024 Launch 180. All rights reserved.
            </div>
            
            <div className="flex gap-6 text-sm">
              <Link to="/privacy-policy" className="text-muted-foreground hover:text-foreground transition-colors">Privacy Policy</Link>
              <Link to="/terms-of-service" className="text-muted-foreground hover:text-foreground transition-colors">Terms of Service</Link>
              <Link to="/refund-policy" className="text-muted-foreground hover:text-foreground transition-colors">Refund Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;