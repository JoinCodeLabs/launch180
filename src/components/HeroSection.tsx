import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Target, Zap } from "lucide-react";

const HeroSection = () => {
  const openApplicationForm = () => {
    window.open('https://app.youform.com/forms/g9fwu8sm', '_blank');
  };

  const openDiscoveryCall = () => {
    window.open('https://calendly.com/launch180/discovery', '_blank');
  };

  return (
    <section className="section-padding pt-32">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Content */}
          <div className="content-left space-content">
            <div className="space-items">
              <div className="badge-primary">
                Next Cohort Starts March 2024
              </div>
              
              <h1 className="heading-xl">
                Launch 180:<br />
                <span className="text-primary">Where Founders Build</span>
              </h1>
              
              <p className="text-large max-w-xl">
                Turn your startup idea into a real product with hands-on support, mentorship, 
                tech help, and a vibrant founder community. 6 months. Execution-obsessed. Launch-focused.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={openApplicationForm}
                className="btn-primary group"
                size="lg"
              >
                Apply Now
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <Button 
                onClick={openDiscoveryCall}
                variant="ghost"
                className="btn-ghost"
                size="lg"
              >
                Book Discovery Call
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center gap-8 pt-8 border-t border-neutral-200">
              <div className="text-center">
                <div className="text-2xl font-semibold text-neutral-900">50+</div>
                <div className="text-small">Startups Launched</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-semibold text-neutral-900">$2M+</div>
                <div className="text-small">Funding Raised</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-semibold text-neutral-900">85%</div>
                <div className="text-small">Success Rate</div>
              </div>
            </div>
          </div>

          {/* Right Column - Visual Elements */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-6">
              {/* Feature Cards */}
              <div className="card-clean card-hover p-6 space-y-3">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <h3 className="heading-sm">Execution Focus</h3>
                <p className="text-body">Not just teaching - building real products together</p>
              </div>

              <div className="card-clean card-hover p-6 space-y-3 mt-8">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <h3 className="heading-sm">Founder Community</h3>
                <p className="text-body">Connect with ambitious builders on the same journey</p>
              </div>

              <div className="card-clean card-hover p-6 space-y-3 -mt-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <h3 className="heading-sm">6 Month Sprint</h3>
                <p className="text-body">Intensive program to take you from idea to launch</p>
              </div>

              <div className="card-clean card-hover p-6 space-y-3 mt-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <div className="w-6 h-6 bg-primary rounded-full"></div>
                </div>
                <h3 className="heading-sm">Tech Support</h3>
                <p className="text-body">Full technical guidance from MVP to production</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;