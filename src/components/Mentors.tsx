import { Star, Linkedin, Twitter, ExternalLink, Award, Users, Target, TrendingUp } from "lucide-react";

const Mentors = () => {
  const mentors = [
    {
      name: "Rajesh Kumar",
      role: "Ex-Google PM, YC Alum",
      company: "Founded 2 successful SaaS companies",
      expertise: "Product Strategy, B2B SaaS",
      achievements: ["₹100Cr+ ARR", "2 exits", "50+ products launched"]
    },
    {
      name: "Priya Nair", 
      role: "Senior Engineering Manager, Meta",
      company: "Built products for 1B+ users",
      expertise: "Technical Architecture, Scaling",
      achievements: ["20+ years exp", "AI/ML expert", "Open source contributor"]
    },
    {
      name: "Arjun Singh",
      role: "Founder & CEO, TechVentures",
      company: "Angel investor in 50+ startups",
      expertise: "Fundraising, Growth Hacking",
      achievements: ["₹500Cr+ funded", "15 IPOs", "Startup mentor"]
    },
    {
      name: "Sneha Sharma",
      role: "VP Marketing, Unicorn Startup",
      company: "0 to 10M users growth expert",
      expertise: "Marketing, User Acquisition",
      achievements: ["10M+ users", "50x growth", "Marketing automation"]
    }
  ];

  const alumniStats = [
    { metric: "₹500M+", label: "Total Funding Raised", icon: <TrendingUp className="w-6 h-6" /> },
    { metric: "200+", label: "Successful Launches", icon: <Target className="w-6 h-6" /> },
    { metric: "95%", label: "Still Operating", icon: <Award className="w-6 h-6" /> },
    { metric: "50+", label: "Industry Verticals", icon: <Users className="w-6 h-6" /> }
  ];

  return (
    <section id="mentors" className="py-24 bg-neutral-50">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-6 text-neutral-900">
            Meet Your Mentors & Community
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Learn from founders who've built billion-dollar companies and get support 
            from a community of ambitious builders just like you.
          </p>
        </div>

        {/* Mentors Grid */}
        <div className="mb-20">
          <h3 className="text-3xl font-semibold text-center mb-12 text-neutral-900">Meet Your Mentors</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mentors.map((mentor, index) => (
              <div 
                key={index} 
                className="bg-white rounded-xl p-6 border border-neutral-200 hover:border-primary/20 transition-colors"
              >
                {/* Avatar */}
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-primary">
                  {mentor.name.split(' ').map(n => n[0]).join('')}
                </div>

                {/* Info */}
                <div className="text-center mb-4">
                  <h4 className="font-semibold text-lg mb-1 text-neutral-900">
                    {mentor.name}
                  </h4>
                  <p className="text-sm font-medium text-primary mb-2">{mentor.role}</p>
                  <p className="text-xs text-neutral-600 mb-3">{mentor.company}</p>
                  
                  {/* Expertise Badge */}
                  <div className="inline-block bg-neutral-100 px-3 py-1 rounded-full text-xs font-medium text-neutral-700 mb-4">
                    {mentor.expertise}
                  </div>
                </div>

                {/* Achievements */}
                <div className="space-y-2 mb-4">
                  {mentor.achievements.map((achievement, achIndex) => (
                    <div key={achIndex} className="flex items-center gap-2 text-xs text-neutral-600">
                      <Award className="w-3 h-3 text-primary flex-shrink-0" />
                      <span>{achievement}</span>
                    </div>
                  ))}
                </div>

                {/* Social Links */}
                {/* <div className="flex justify-center gap-2">
                  <div className="w-8 h-8 bg-neutral-100 rounded-lg flex items-center justify-center cursor-pointer hover:bg-primary/10 transition-colors">
                    <Linkedin className="w-4 h-4 text-neutral-600" />
                  </div>
                  <div className="w-8 h-8 bg-neutral-100 rounded-lg flex items-center justify-center cursor-pointer hover:bg-primary/10 transition-colors">
                    <Twitter className="w-4 h-4 text-neutral-600" />
                  </div>
                </div> */}
              </div>
            ))}
          </div>
        </div>

        {/* Community Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Community Visual */}
          <div className="bg-white rounded-xl p-8 border border-neutral-200">
            <div className="w-full h-64 bg-neutral-100 rounded-xl flex items-center justify-center relative overflow-hidden mb-6">
              {/* Network visualization */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="grid grid-cols-4 gap-6 opacity-40">
                  {[...Array(16)].map((_, i) => (
                    <div key={i} className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center text-xs text-primary">
                      {i + 1}
                    </div>
                  ))}
                </div>
              </div>
              <div className="text-center relative z-10">
                <Users className="w-12 h-12 text-primary mx-auto mb-2" />
                <div className="text-lg font-semibold text-neutral-900">Connected Community</div>
              </div>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center bg-neutral-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-primary">500+</div>
                <div className="text-sm text-neutral-600">Active Founders</div>
              </div>
              <div className="text-center bg-neutral-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-primary">24/7</div>
                <div className="text-sm text-neutral-600">Support</div>
              </div>
            </div>
          </div>

          {/* Community Benefits */}
          <div>
            <h3 className="text-3xl font-semibold mb-6 text-neutral-900">
              Join the Builder Community
            </h3>
            <p className="text-neutral-600 mb-8 leading-relaxed">
              When you join Launch 180, you're not just getting a program - you're joining 
              a lifetime community of ambitious founders who support each other through 
              every stage of the startup journey.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4 bg-white rounded-lg p-4 border border-neutral-200">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-neutral-900">Daily Co-working Sessions</h4>
                  <p className="text-neutral-600 text-sm">Virtual co-working spaces where founders build together and stay accountable.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white rounded-lg p-4 border border-neutral-200">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <Target className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-neutral-900">Peer Learning Groups</h4>
                  <p className="text-neutral-600 text-sm">Small cohorts matched by industry, stage, and complementary skills.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white rounded-lg p-4 border border-neutral-200">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <Award className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-neutral-900">Alumni Network</h4>
                  <p className="text-neutral-600 text-sm">Access to successful founders for partnerships, investments, and advice.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Alumni Success Stats */}
        <div className="text-center">
          <h3 className="text-3xl font-semibold mb-12 text-neutral-900">
            Alumni Success Stories
          </h3>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {alumniStats.map((stat, index) => (
              <div key={index} className="bg-white rounded-xl p-6 border border-neutral-200 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <div className="text-primary">{stat.icon}</div>
                </div>
                <div className="text-3xl font-bold text-neutral-900 mb-2">{stat.metric}</div>
                <div className="text-neutral-600 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="bg-white rounded-xl p-8 border border-neutral-200 max-w-2xl mx-auto">
            <h4 className="text-2xl font-semibold mb-4 text-neutral-900">Ready to Join This Community?</h4>
            <p className="text-neutral-600 mb-6">
              Connect with world-class mentors and ambitious founders who will become 
              your co-founders, customers, and lifelong collaborators.
            </p>
            <button 
              onClick={() => window.open('https://app.youform.com/forms/g9fwu8sm', '_blank')}
              className="bg-primary text-white font-semibold px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors inline-flex items-center gap-2"
            >
              Apply to Join
              <ExternalLink className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mentors;