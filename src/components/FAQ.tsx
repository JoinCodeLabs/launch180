import { useState } from "react";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";

const FAQ = () => {
  const [openItems, setOpenItems] = useState<Set<number>>(new Set([0]));

  const toggleItem = (index: number) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(index)) {
      newOpenItems.delete(index);
    } else {
      newOpenItems.add(index);
    }
    setOpenItems(newOpenItems);
  };

  const faqs = [
    {
      question: "Do I need a tech background to join Launch 180?",
      answer: "Absolutely not! We welcome founders from all backgrounds - business, design, marketing, healthcare, finance, and more. Our program includes dedicated tech support and we'll help you either learn the basics or find technical co-founders. Many of our most successful founders started with zero coding experience."
    },
    {
      question: "What's the time commitment for the 6-month program?",
      answer: "Expect to dedicate 15-25 hours per week to your startup during Launch 180. This includes weekly mentor calls, daily check-ins, building activities, and community participation. We're flexible with schedules for working professionals - many founders complete the program while keeping their day jobs initially."
    },
    {
      question: "What types of startups do you accept?",
      answer: "We're industry-agnostic but focus on scalable business models. We accept SaaS, mobile apps, marketplaces, fintech, healthtech, edtech, e-commerce, and more. We look for founders with clear target markets and problems worth solving, regardless of the sector."
    },
    {
      question: "What happens after I launch? Do you provide ongoing support?",
      answer: "Yes! Launch 180 includes 6 months of alumni support post-launch. This includes access to our investor network, ongoing mentorship, advanced workshops, and our founder community. We're invested in your long-term success, not just the initial launch."
    },
    {
      question: "How much does Launch 180 cost and what are the payment options?",
      answer: "The program costs ₹75,000 + 3% equity. We offer flexible payment options: full upfront payment, 3-month installments, or equity-only for exceptional cases. We also help you apply for government grants and startup funding to cover costs."
    },
    {
      question: "Is the launch guarantee real? What if I don't launch?",
      answer: "Our guarantee is 100% real. If you complete all program requirements and don't launch by month 6, you get a full refund of fees paid. We've had a 95% launch rate because we provide the accountability, support, and resources needed to succeed."
    },
    {
      question: "How is this different from other accelerators like Y Combinator?",
      answer: "While YC focuses on already-launched companies seeking rapid growth, Launch 180 specializes in taking founders from idea to launch. We provide more hands-on technical support, longer timeframes for building, and personalized attention. We're perfect for pre-launch founders who need more support than traditional accelerators provide."
    },
    {
      question: "Can I join if I already have an MVP or some customers?",
      answer: "Absolutely! We work with founders at different stages. If you have an MVP but need help with growth, marketing, or scaling, we'll customize your program accordingly. You might even be able to complete certain milestones faster and focus more on advanced topics."
    },
    {
      question: "Is the program entirely online or are there in-person events?",
      answer: "Launch 180 is primarily online, making it accessible to founders across India and globally. However, we host optional in-person Demo Days, networking events, and workshops in major cities. The online format allows for flexible participation while maintaining strong community connections."
    },
    {
      question: "How do you help with finding co-founders?",
      answer: "We actively facilitate co-founder matching through our network of technical and business professionals. This includes speed-dating events, skills matching, complementary founder introductions, and guidance on equity splits and agreements. Many founders find their co-founders within our community."
    }
  ];

  return (
    <section id="faq" className="py-20 relative">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 glass-card px-6 py-3 rounded-xl mb-6">
            <HelpCircle className="w-5 h-5 text-primary" />
            <span className="text-sm font-semibold gradient-text">FREQUENTLY ASKED QUESTIONS</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Got <span className="gradient-text">Questions</span>?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Everything you need to know about Launch 180. Can't find your answer? 
            Book a discovery call and we'll answer all your questions personally.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="glass-card rounded-2xl overflow-hidden hover:scale-[1.02] transition-all duration-300"
            >
              <button
                onClick={() => toggleItem(index)}
                className="w-full p-6 text-left flex items-center justify-between hover:bg-primary/5 transition-colors"
              >
                <h3 className="text-lg font-semibold pr-4 group-hover:text-primary transition-colors">
                  {faq.question}
                </h3>
                <div className={`transition-transform duration-300 ${openItems.has(index) ? 'rotate-180' : ''}`}>
                  {openItems.has(index) ? (
                    <ChevronUp className="w-5 h-5 text-primary" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-muted-foreground" />
                  )}
                </div>
              </button>
              
              <div className={`overflow-hidden transition-all duration-300 ${
                openItems.has(index) ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
              }`}>
                <div className="px-6 pb-6 border-t border-border/20">
                  <p className="text-muted-foreground leading-relaxed pt-4">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Still have questions CTA */}
        <div className="mt-16 text-center">
          <div className="glass-card p-8 rounded-3xl neon-glow max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">
              Still Have Questions?
            </h3>
            <p className="text-muted-foreground mb-6">
              Book a free discovery call and we'll answer everything personally. 
              No sales pressure - just honest answers about whether Launch 180 is right for you.
            </p>
            <button 
              onClick={() => window.open('https://app.youform.com/forms/g9fwu8sm', '_blank')}
              className="bg-gradient-cosmic text-black font-bold px-10 py-4 text-lg rounded-2xl neon-glow hover:scale-105 transition-all duration-300"            >
              Book Free Discovery Call
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;