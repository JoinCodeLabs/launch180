import { Button } from "@/components/ui/button";
import { Check, X, ArrowRight } from "lucide-react";

const Comparison = () => {
  const openApplicationForm = () => {
    window.open('https://app.youform.com/forms/g9fwu8sm', '_blank');
  };

  const features = [
    {
      feature: "Program Duration",
      launch180: "6 months intensive",
      others: "3-12 months varies",
      launch180Better: true
    },
    {
      feature: "Hands-on Building",
      launch180: "Weekly product sprints",
      others: "Mostly theoretical",
      launch180Better: true
    },
    {
      feature: "Technical Support",
      launch180: "Full-stack development help",
      others: "Limited or none",
      launch180Better: true
    },
    {
      feature: "Cohort Size",
      launch180: "15 founders (intimate)",
      others: "50-100+ founders",
      launch180Better: true
    },
    {
      feature: "Equity Taken",
      launch180: "0-3% (optional)",
      others: "5-8% required",
      launch180Better: true
    },
    {
      feature: "Launch Guarantee",
      launch180: "Product to market focus",
      others: "Education focused",
      launch180Better: true
    },
    {
      feature: "Community Access",
      launch180: "Lifetime alumni network",
      others: "Limited post-program",
      launch180Better: true
    },
    {
      feature: "Mentor Quality",
      launch180: "Active founders & CTOs",
      others: "Mixed backgrounds",
      launch180Better: true
    }
  ];

  const differentiators = [
    {
      title: "Launch Focused",
      description: "Every week moves you closer to launch. No fluff, no theory-only sessions."
    },
    {
      title: "Technical Excellence",
      description: "Full development support from architecture to deployment."
    },
    {
      title: "Intimate Cohort",
      description: "15 founders max. You get personal attention, not mass education."
    }
  ];

  return (
    <section className="section-padding">
      <div className="section-container space-section">
        {/* Header */}
        <div className="content-center space-content max-w-3xl mx-auto">
          <div className="badge-primary">Why Choose Launch 180?</div>
          <h2 className="heading-lg">Built different from the ground up</h2>
          <p className="text-large">
            Most accelerators focus on education. We focus on execution. 
            Here's how we compare to traditional programs.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="card-clean overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-3 gap-4 p-6 bg-neutral-50 border-b border-neutral-200">
            <div className="text-body font-medium">Feature</div>
            <div className="text-center">
              <div className="text-body font-medium">Launch 180</div>
            </div>
            <div className="text-center">
              <div className="text-body font-medium">Other Accelerators</div>
            </div>
          </div>

          {/* Table Rows */}
          {features.map((item, index) => (
            <div key={index} className="grid grid-cols-3 gap-4 p-6 border-b border-neutral-200 last:border-b-0">
              <div className="text-body font-medium">{item.feature}</div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-2">
                  <Check className="w-4 h-4 text-green-600" />
                  <span className="text-body">{item.launch180}</span>
                </div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-2">
                  <X className="w-4 h-4 text-red-400" />
                  <span className="text-body text-neutral-500">{item.others}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Key Differentiators */}
        <div className="grid grid-3 gap-8">
          {differentiators.map((diff, index) => (
            <div key={index} className="content-center space-y-3">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Check className="w-6 h-6 text-primary" />
              </div>
              <h3 className="heading-sm">{diff.title}</h3>
              <p className="text-body">{diff.description}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="content-center space-content">
          <h3 className="heading-md">Ready to build different?</h3>
          <p className="text-large max-w-2xl">
            Stop learning about startups. Start building one.
          </p>
          <Button 
            onClick={openApplicationForm}
            className="btn-primary group"
            size="lg"
          >
            Apply to Launch 180
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Comparison;