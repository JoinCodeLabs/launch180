import { Mail, MessageCircle, Phone, Clock, ArrowRight, Send } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 relative">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-accent/10" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Ready to <span className="gradient-text">Launch</span>?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Don't wait another day to turn your startup idea into reality. 
            The next cohort starts soon and spots fill fast.
          </p>
        </div>

        {/* Contact Options */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {/* Apply Now */}
          <div className="text-center glass-card p-8 rounded-2xl group hover:scale-105 transition-all duration-300">
            <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <Send className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors">Apply Now</h3>
            <p className="text-muted-foreground mb-6">
              Submit your application and start your journey to launching a real startup in 180 days.
            </p>
            <button 
              onClick={() => window.open('https://app.youform.com/forms/g9fwu8sm', '_blank')}
              className="bg-gradient-cosmic text-white font-bold px-8 py-3 rounded-xl neon-glow hover:scale-105 transition-all duration-300 group"
            >
              Apply Now
              <ArrowRight className="ml-2 w-4 h-4 inline group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Email Contact */}
          <div className="text-center glass-card p-8 rounded-2xl group hover:scale-105 transition-all duration-300">
            <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <Mail className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors">Email Us</h3>
            <p className="text-muted-foreground mb-6">
              Have questions? Send us an email and we'll get back to you within 24 hours.
            </p>
            <a 
              href="mailto:hello@launch180.com" 
              className="bg-gradient-cosmic text-white font-bold px-8 py-3 rounded-xl neon-glow hover:scale-105 transition-all duration-300 group"
            >
              hello@launch180.com
            </a>
          </div>

          {/* WhatsApp Contact */}
          <div className="text-center glass-card p-8 rounded-2xl group hover:scale-105 transition-all duration-300">
            <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <MessageCircle className="w-8 h-8 text-accent" />
            </div>
            <h3 className="text-xl font-bold mb-4 group-hover:text-accent transition-colors">WhatsApp</h3>
            <p className="text-muted-foreground mb-6">
              Get instant answers to your questions via WhatsApp. We're available 12 hours daily.
            </p>
            <a 
              href="https://wa.me/919876543210" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-gradient-cosmic text-white font-bold px-8 py-3 rounded-xl neon-glow hover:scale-105 transition-all duration-300 group"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* Urgency Section */}
        <div className="text-center mb-16">
          <div className="glass-card p-8 rounded-3xl neon-glow max-w-4xl mx-auto">
            <div className="flex items-center justify-center gap-4 mb-6">
              <Clock className="w-8 h-8 text-accent animate-pulse" />
              <h3 className="text-2xl font-bold">Next Cohort Starting Soon!</h3>
            </div>
            
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              We only accept 25 founders per cohort to ensure personalized attention. 
              The next batch starts in <span className="text-accent font-bold">2 weeks</span> and 
              we're already 60% full.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-1">25</div>
                <div className="text-sm text-muted-foreground">Total Spots</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent mb-1">15</div>
                <div className="text-sm text-muted-foreground">Spots Taken</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent mb-1">10</div>
                <div className="text-sm text-muted-foreground">Spots Left</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-1">2</div>
                <div className="text-sm text-muted-foreground">Weeks Left</div>
              </div>
            </div>

            <button 
              onClick={() => window.open('https://app.youform.com/forms/g9fwu8sm', '_blank')}
              className="bg-gradient-cosmic text-white font-bold px-12 py-4 text-xl rounded-2xl neon-glow hover:scale-105 transition-all duration-300 group"
            >
              Secure Your Spot Now
              <ArrowRight className="ml-2 w-6 h-6 inline group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Application Process */}
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-8">What Happens After You Apply?</h3>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mb-4">
                <span className="text-primary font-bold">1</span>
              </div>
              <h4 className="font-semibold mb-2">Application Review</h4>
              <p className="text-muted-foreground text-sm">We review your application within 48 hours</p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mb-4">
                <span className="text-primary font-bold">2</span>
              </div>
              <h4 className="font-semibold mb-2">Discovery Call</h4>
              <p className="text-muted-foreground text-sm">30-minute call to discuss your goals and fit</p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mb-4">
                <span className="text-accent font-bold">3</span>
              </div>
              <h4 className="font-semibold mb-2">Welcome!</h4>
              <p className="text-muted-foreground text-sm">Join the cohort and start building immediately</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;