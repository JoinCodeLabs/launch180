import { Button } from "@/components/ui/button";
import { CheckCircle, Search, Hammer, Users, Rocket, Trophy, ArrowRight } from "lucide-react";

const Timeline = () => {
  const openApplicationForm = () => {
    window.open('https://app.youform.com/forms/g9fwu8sm', '_blank');
  };

  const phases = [
    {
      month: "Month 1-2",
      title: "Validate & Plan",
      icon: Search,
      description: "Customer discovery, market validation, and product planning",
      deliverables: ["Customer interviews", "Market research", "Product requirements", "Technical architecture"]
    },
    {
      month: "Month 3-4", 
      title: "Build MVP",
      icon: Hammer,
      description: "Develop core features and get your minimum viable product ready",
      deliverables: ["Core functionality", "User interface", "Basic integrations", "Testing framework"]
    },
    {
      month: "Month 5",
      title: "Test & Iterate",
      icon: Users,
      description: "Beta testing with real users and product improvements",
      deliverables: ["Beta user feedback", "Product iterations", "Performance optimization", "Launch preparation"]
    },
    {
      month: "Month 6",
      title: "Launch",
      icon: Rocket,
      description: "Go-to-market execution and public launch",
      deliverables: ["Marketing campaigns", "Public launch", "Customer acquisition", "Demo day presentation"]
    }
  ];

  const outcomes = [
    { icon: CheckCircle, text: "Working product with paying customers" },
    { icon: CheckCircle, text: "Validated business model" },
    { icon: CheckCircle, text: "Strong founder network" },
    { icon: CheckCircle, text: "Investment-ready pitch deck" },
    { icon: CheckCircle, text: "Go-to-market strategy" },
    { icon: CheckCircle, text: "Technical foundation for scale" }
  ];

  return (
    <section id="journey" className="section-padding bg-neutral-50">
      <div className="section-container space-section">
        {/* Header */}
        <div className="content-center space-content max-w-3xl mx-auto">
          <h2 className="heading-lg">Your 180-day journey</h2>
          <p className="text-large">
            A structured path from idea to launch, with clear milestones and deliverables every step of the way.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line - Desktop */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-0.5 bg-neutral-200"></div>
          
          <div className="grid lg:grid-cols-4 gap-8 lg:gap-4">
            {phases.map((phase, index) => (
              <div key={index} className="relative">
                {/* Timeline Dot - Desktop */}
                <div className="hidden lg:flex absolute top-12 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-primary rounded-full items-center justify-center z-10">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>

                {/* Content Card */}
                <div className="card-clean p-6 space-y-4 mt-20 lg:mt-24">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <phase.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="text-small font-medium text-primary">{phase.month}</div>
                      <h3 className="heading-sm">{phase.title}</h3>
                    </div>
                  </div>
                  
                  <p className="text-body">{phase.description}</p>
                  
                  <div className="space-y-2">
                    <div className="text-small font-medium text-neutral-900">Key Deliverables:</div>
                    <ul className="space-y-1">
                      {phase.deliverables.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-center gap-2 text-body">
                          <div className="w-1.5 h-1.5 bg-neutral-400 rounded-full"></div>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Outcomes Section */}
        <div className="card-clean p-12 space-content">
          <div className="content-center space-y-8">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto">
                <Trophy className="w-8 h-8 text-primary" />
              </div>
              <h3 className="heading-md">What you'll achieve</h3>
              <p className="text-large max-w-2xl">
                By the end of 6 months, you'll have everything you need to run a successful startup.
              </p>
            </div>

            <div className="grid grid-2 gap-4 max-w-2xl mx-auto">
              {outcomes.map((outcome, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span className="text-body whitespace-nowrap">{outcome.text}</span>
                </div>
              ))}
            </div>

            <Button 
              onClick={openApplicationForm}
              className="btn-primary group"
              size="lg"
            >
              Start Your Journey
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
