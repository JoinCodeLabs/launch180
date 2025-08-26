import { ArrowRight, Users, Calendar, Target, Rocket, Trophy, Phone } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      title: "Apply",
      description: "Submit your application and tell us about your startup idea or current progress.",
      icon: <Target className="w-6 h-6" />
    },
    {
      title: "Discovery Call",
      description: "1:1 video call to understand your goals, assess fit, and plan your journey.",
      icon: <Phone className="w-6 h-6" />
    },
    {
      title: "Selection",
      description: "Get accepted into the next cohort and receive your personalized launch plan.",
      icon: <Users className="w-6 h-6" />
    },
    {
      title: "6-Month Journey",
      description: "Daily accountability, weekly mentorship, and hands-on building toward launch.",
      icon: <Calendar className="w-6 h-6" />
    },
    {
      title: "Launch",
      description: "Go live with your product, acquire customers, and start generating revenue.",
      icon: <Rocket className="w-6 h-6" />
    },
    {
      title: "Demo Day & Beyond",
      description: "Pitch to investors, apply for funding, and get ongoing alumni support.",
      icon: <Trophy className="w-6 h-6" />
    }
  ];

  return (
    <section className="py-24 bg-neutral-50">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-6 text-neutral-900">
            How Launch 180 Works
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Your step-by-step journey from idea to launch. Simple process, focused results.
          </p>
        </div>

        {/* Clean Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 border border-neutral-200 hover:border-primary/20 transition-colors"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-neutral-100 rounded-lg flex items-center justify-center text-neutral-600">
                  {step.icon}
                </div>
              </div>

              <h3 className="text-xl font-semibold mb-3 text-neutral-900">
                {step.title}
              </h3>
              <p className="text-neutral-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Process Benefits */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="text-center bg-white rounded-xl p-8 border border-neutral-200">
            <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-6">
              <Target className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-4 text-neutral-900">Fast Track</h3>
            <p className="text-neutral-600">
              No waiting months to start. Apply today, call this week, launch in 180 days.
            </p>
          </div>

          <div className="text-center bg-white rounded-xl p-8 border border-neutral-200">
            <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-6">
              <Users className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-4 text-neutral-900">Personalized</h3>
            <p className="text-neutral-600">
              Every founder gets a custom plan based on their idea, skills, and goals.
            </p>
          </div>

          <div className="text-center bg-white rounded-xl p-8 border border-neutral-200">
            <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-6">
              <Rocket className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-4 text-neutral-900">Hands-On</h3>
            <p className="text-neutral-600">
              We don't just advise - we code, design, market, and build alongside you.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <div className="bg-white rounded-xl p-8 border border-neutral-200 max-w-2xl mx-auto">
            <h3 className="text-2xl font-semibold mb-4 text-neutral-900">
              Ready to Start Your Journey?
            </h3>
            <p className="text-neutral-600 mb-6">
              The next cohort starts soon. Don't wait another day to turn your idea into reality.
            </p>
            <button
              onClick={() => window.open('https://app.youform.com/forms/g9fwu8sm', '_blank')}
              className="bg-primary text-white font-semibold px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors inline-flex items-center gap-2"
            >
              Apply Now - It's Free
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
