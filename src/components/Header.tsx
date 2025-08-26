import { Button } from "@/components/ui/button";
import { Rocket } from "lucide-react";

const Header = () => {
  const openApplicationForm = () => {
    window.open('https://app.youform.com/forms/g9fwu8sm', '_blank');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container-width">
        <div className="flex items-center justify-between h-16 px-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-accent rounded-md flex items-center justify-center">
              <Rocket className="w-5 h-5 text-accent-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground"></span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#program" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Program</a>
            <a href="#journey" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Journey</a>
            <a href="#mentors" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Mentors</a>
            <a href="#faq" className="text-muted-foreground hover:text-foreground transition-colors text-sm">FAQ</a>
            <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Contact</a>
          </nav>

          {/* CTA Button */}
          <Button 
            onClick={openApplicationForm}
            className="bg-accent text-accent-foreground hover:bg-accent/90 font-medium"
          >
            Apply Now
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;