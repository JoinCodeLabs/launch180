import { Star, Building2, TrendingUp } from "lucide-react";

const SocialProof = () => {
  const companies = [
    "TechCorp", "StartupHub", "InnovateX", "BuildFast", "LaunchPad", 
    "ScaleUp", "VentureX", "CodeLab", "DevStudio", "GrowthCo"
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Founder, TechFlow",
      content: "Launch 180 transformed my vague startup idea into a working product. The hands-on approach and technical support were exactly what I needed.",
      rating: 5
    },
    {
      name: "Marcus Rodriguez",
      role: "CEO, DataSync",
      content: "The execution focus is unmatched. Instead of just learning theory, we built real features every week. Launched in 5 months with paying customers.",
      rating: 5
    },
    {
      name: "Emily Watson",
      role: "Co-founder, AIAssist",
      content: "The mentor network and founder community are incredible. Having experienced builders guide you through real challenges makes all the difference.",
      rating: 5
    }
  ];

  return (
    <section className="section-padding bg-neutral-50">
      <div className="section-container space-section">
        {/* Company Logos */}
        <div className="content-center space-content">
          <p className="text-small uppercase tracking-wider">Trusted by founders from</p>
          <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-10 gap-8 items-center opacity-60">
            {companies.map((company, index) => (
              <div key={index} className="content-center">
                <Building2 className="w-8 h-8 text-neutral-400" />
                <span className="text-xs font-medium text-neutral-500 mt-1">{company}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-3 text-center">
          <div className="space-y-2">
            <div className="text-4xl font-semibold text-neutral-900">50+</div>
            <div className="text-body">Startups Launched</div>
            <div className="text-small">Since 2023</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl font-semibold text-neutral-900">$2.1M</div>
            <div className="text-body">Total Funding Raised</div>
            <div className="text-small">By our alumni</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl font-semibold text-neutral-900">85%</div>
            <div className="text-body">Success Rate</div>
            <div className="text-small">Product to market</div>
          </div>
        </div>

        {/* Testimonials */}
        <div>
          <div className="content-center mb-12">
            <h2 className="heading-lg">What founders say</h2>
            <p className="text-large">Real feedback from our community</p>
          </div>

          <div className="grid grid-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card-clean p-8 space-y-4">
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-body italic">"{testimonial.content}"</p>
                <div className="pt-4 border-t border-neutral-200">
                  <div className="font-medium text-neutral-900">{testimonial.name}</div>
                  <div className="text-small">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;