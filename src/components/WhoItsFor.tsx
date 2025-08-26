import { Button } from "@/components/ui/button";
import { User, Code, Lightbulb, Target, ArrowRight } from "lucide-react";

const WhoItsFor = () => {
  const openApplicationForm = () => {
    window.open('https://app.youform.com/forms/g9fwu8sm', '_blank');
  };

  const founderTypes = [
    {
      icon: Lightbulb,
      title: "First-time Founders",
      description: "Have a great idea but need guidance on execution, product development, and bringing it to market.",
      points: ["Idea validation", "Product roadmap", "Technical guidance"]
    },
    {
      icon: Code,
      title: "Technical Founders",
      description: "Can build the product but need help with business strategy, customer discovery, and go-to-market.",
      points: ["Business strategy", "Customer research", "Marketing channels"]
    },
    {
      icon: Target,
      title: "Serial Entrepreneurs",
      description: "Looking to fast-track their next venture with proven frameworks and expert mentorship.",
      points: ["Accelerated timeline", "Expert network", "Best practices"]
    },
    {
      icon: User,
      title: "Career Transitioners",
      description: "Professionals ready to leave corporate and build their own product with structured support.",
      points: ["Transition planning", "Risk mitigation", "Network building"]
    }
  ];

  return (
    <section id="program" className="section-padding">
      <div className="section-container space-section">
        {/* Header */}
        <div className="content-center space-content max-w-3xl mx-auto">
          <h2 className="heading-lg">Is Launch 180 right for you?</h2>
          <p className="text-large">
            We work with ambitious founders who are serious about building and launching 
            their startup in 6 months, not just learning about entrepreneurship.
          </p>
        </div>

        {/* Founder Types */}
        <div className="grid grid-2 gap-12">
          {founderTypes.map((type, index) => (
            <div key={index} className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center">
                  <type.icon className="w-8 h-8 text-primary" />
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="heading-sm">{type.title}</h3>
                  <p className="text-body">{type.description}</p>
                </div>
                <ul className="space-y-2">
                  {type.points.map((point, pointIndex) => (
                    <li key={pointIndex} className="flex items-center gap-2 text-body">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="card-clean p-12 text-center space-content">
          <div className="space-y-4">
            <h3 className="heading-md">Ready to commit to your startup journey?</h3>
            <p className="text-large max-w-2xl mx-auto">
              Launch 180 is for founders who are ready to dedicate 6 months to building something real. 
              If you're looking for casual learning, this isn't the program for you.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={openApplicationForm}
              className="btn-primary group"
              size="lg"
            >
              Apply Now
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          <div className="flex items-center justify-center gap-8 pt-8 border-t border-neutral-200">
            <div className="text-center">
              <div className="text-lg font-semibold text-neutral-900">20 hrs/week</div>
              <div className="text-small">Time commitment</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-neutral-900">6 months</div>
              <div className="text-small">Program duration</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-neutral-900">15 spots</div>
              <div className="text-small">Cohort size</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoItsFor;