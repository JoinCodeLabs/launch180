import { Calendar, Clock, CreditCard, Users, Laptop, MapPin, Trophy, ArrowRight, CheckCircle } from "lucide-react";

const ProgramDetails = () => {
  const schedule = [
    { 
      week: "Week 1-4", 
      phase: "Phase 1",
      focus: "Validation & Planning", 
      activities: ["Market research", "Customer interviews", "Business model", "Tech planning"] 
    },
    { 
      week: "Week 5-12", 
      phase: "Phase 2",
      focus: "MVP Development", 
      activities: ["Product building", "Team formation", "Co-founder matching", "Tech support"] 
    },
    { 
      week: "Week 13-20", 
      phase: "Phase 3", 
      focus: "Testing & Iteration", 
      activities: ["Beta testing", "User feedback", "Product iteration", "Marketing prep"] 
    },
    { 
      week: "Week 21-24", 
      phase: "Phase 4",
      focus: "Launch & Growth", 
      activities: ["Product launch", "Customer acquisition", "Revenue generation", "Demo Day prep"] 
    }
  ];

  const pricing = {
    fee: "₹75,000",
    equity: "3%",
    installments: "3 monthly payments of ₹25,000",
    equityOnly: "Available for exceptional candidates",
    guarantee: "Full refund if you don't launch"
  };

  const format = [
    {
      icon: <Laptop className="w-6 h-6" />,
      title: "100% Online",
      description: "Accessible from anywhere in India or globally"
    },
    {
      icon: <Calendar className="w-6 h-6" />,
      title: "Live Workshops",
      description: "2-3 interactive sessions per week"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Small Cohorts",
      description: "Maximum 25 founders per batch"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Optional Meetups",
      description: "In-person events in major cities"
    }
  ];

  const included = [
    "24 weeks of intensive mentorship",
    "Weekly 1:1 calls with mentors", 
    "Daily accountability check-ins",
    "Technical development support",
    "Co-founder matching services",
    "Marketing & growth guidance",
    "Investor network access",
    "Demo Day presentation",
    "6 months post-launch support",
    "Lifetime alumni community"
  ];

  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-6 text-neutral-900">
            Program Details
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Everything you need to know about structure, pricing, and what to expect 
            during your 180-day journey.
          </p>
        </div>

        {/* Program Format */}
        <div className="mb-20">
          <h3 className="text-3xl font-semibold text-center mb-12 text-neutral-900">Program Format</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {format.map((item, index) => (
              <div key={index} className="text-center bg-neutral-50 rounded-xl p-6 border border-neutral-200">
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <div className="text-primary">
                    {item.icon}
                  </div>
                </div>
                <h4 className="font-semibold text-lg mb-3 text-neutral-900">{item.title}</h4>
                <p className="text-neutral-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 24-Week Schedule */}
        <div className="mb-20">
          <h3 className="text-3xl font-semibold text-center mb-12 text-neutral-900">24-Week Schedule</h3>
          
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {schedule.map((phase, index) => (
                <div key={index} className="bg-white rounded-xl p-8 border border-neutral-200 hover:border-primary/20 transition-colors">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-lg">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-primary mb-1">{phase.phase}</div>
                      <h4 className="text-xl font-semibold text-neutral-900">{phase.focus}</h4>
                      <p className="text-neutral-500 text-sm">{phase.week}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    {phase.activities.map((activity, actIndex) => (
                      <div key={actIndex} className="flex items-center gap-3">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                        <span className="text-neutral-700">{activity}</span>
                      </div>
                    ))}
                  </div>
                  
                  {/* <div className="mt-6 w-full bg-neutral-200 rounded-full h-2">
                    <div 
                      className="h-full bg-primary rounded-full transition-all duration-500" 
                      style={{width: `${((index + 1) / schedule.length) * 100}%`}}
                    ></div>
                  </div> */}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Investment & Pricing */}
        <div className="mb-20">
          <h3 className="text-3xl font-semibold text-center mb-12 text-neutral-900">Investment & Pricing</h3>
          
          <div className="max-w-6xl mx-auto">
            <div className="bg-neutral-50 rounded-xl p-8 border border-neutral-200">
              <div className="grid lg:grid-cols-2 gap-12">
                {/* Pricing Details */}
                <div>
                  <h4 className="text-2xl font-semibold mb-6 text-neutral-900">Program Investment</h4>
                  
                  <div className="bg-white rounded-xl p-6 border border-neutral-200 mb-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <CreditCard className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-neutral-900">{pricing.fee} + {pricing.equity} equity</div>
                        <div className="text-neutral-600 text-sm">Total program cost</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-white rounded-xl p-6 border border-neutral-200">
                    <h5 className="font-semibold mb-4 text-neutral-900">Payment Options:</h5>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-primary" />
                        <span className="text-neutral-700">Full upfront payment</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-primary" />
                        <span className="text-neutral-700">{pricing.installments}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-primary" />
                        <span className="text-neutral-700">Equity-only for exceptional cases</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-primary" />
                        <span className="text-neutral-700">Government grant assistance</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* What's Included */}
                <div>
                  <h4 className="text-2xl font-semibold mb-6 text-neutral-900">What's Included</h4>
                  
                  <div className="bg-white rounded-xl p-6 border border-neutral-200">
                    <div className="grid grid-cols-1 gap-3">
                      {included.map((item, index) => (
                        <div key={index} className="flex items-center gap-3 py-2">
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                          <span className="text-neutral-700">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Guarantee */}
              <div className="mt-8 pt-8 border-t border-neutral-200 text-center">
                <div className="inline-flex items-center gap-3 bg-primary/10 px-6 py-3 rounded-lg">
                  <Trophy className="w-6 h-6 text-primary" />
                  <span className="font-semibold text-primary">Launch Focused: {pricing.guarantee}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Time Commitment */}
        <div className="mb-20">
          <h3 className="text-3xl font-semibold text-center mb-12 text-neutral-900">Time Commitment</h3>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="text-center bg-white rounded-xl p-6 border border-neutral-200">
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-primary" />
              </div>
              <div className="text-2xl font-bold mb-2 text-neutral-900">15-25 hrs/week</div>
              <div className="text-neutral-600">Average time commitment</div>
            </div>
            
            <div className="text-center bg-white rounded-xl p-6 border border-neutral-200">
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-primary" />
              </div>
              <div className="text-2xl font-bold mb-2 text-neutral-900">3 sessions/week</div>
              <div className="text-neutral-600">Live workshops & calls</div>
            </div>
            
            <div className="text-center bg-white rounded-xl p-6 border border-neutral-200">
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <div className="text-2xl font-bold mb-2 text-neutral-900">Daily check-ins</div>
              <div className="text-neutral-600">Accountability & support</div>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center">
          <div className="bg-white rounded-xl p-8 border border-neutral-200 max-w-2xl mx-auto">
            <h3 className="text-2xl font-semibold mb-4 text-neutral-900">
              Ready to Commit to Your Success?
            </h3>
            <p className="text-neutral-600 mb-6">
              Launch 180 is an investment in your future. Join founders who are serious 
              about building real companies and generating real revenue.
            </p>
            <button 
              onClick={() => window.open('https://app.youform.com/forms/g9fwu8sm', '_blank')}
              className="bg-primary text-white font-semibold px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors inline-flex items-center gap-2"
            >
              Apply Now - Secure Your Spot
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgramDetails;