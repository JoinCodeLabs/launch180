import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowLeft } from "lucide-react";
import { useEffect } from "react";
import { Link } from "react-router-dom";

const RefundPolicy = () => {
    useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            {/* Back Navigation */}
            <Link to="/" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-8">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>

            {/* Header */}
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold mb-4 text-neutral-900">Refund Policy</h1>
              <p className="text-neutral-600">Last updated: December 2024</p>
            </div>

            {/* Content */}
            <div className="prose prose-neutral max-w-none">
              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-neutral-900">Our Commitment</h2>
                <p className="text-neutral-700 mb-4">
                  At Launch 180, we're committed to your success. Our refund policy reflects our confidence 
                  in the program and our dedication to helping you launch your startup successfully.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-neutral-900">Launch-Focused Guarantee</h2>
                <div className="bg-primary/10 rounded-lg p-6 border border-primary/20 mb-6">
                  <h3 className="text-xl font-semibold mb-3 text-primary">Full Refund if You Don't Launch</h3>
                  <p className="text-neutral-700 mb-4">
                    We offer a full refund of your program fees (₹75,000) if you complete all program 
                    requirements but don't successfully launch your product by the end of the 24-week program.
                  </p>
                </div>

                <h3 className="text-lg font-semibold mb-3 text-neutral-900">Eligibility Criteria:</h3>
                <ul className="list-disc pl-6 text-neutral-700 space-y-2 mb-6">
                  <li>Complete attendance at 90% or more of scheduled sessions</li>
                  <li>Submit all required assignments and milestones on time</li>
                  <li>Actively participate in mentorship calls and workshops</li>
                  <li>Follow the personalized launch plan provided by mentors</li>
                  <li>Make genuine effort to validate, build, and launch your product</li>
                </ul>

                <p className="text-neutral-700 mb-4">
                  <strong>Note:</strong> The equity component (3%) is non-refundable as it represents our 
                  ongoing investment in your startup's future success.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-neutral-900">Early Withdrawal Policy</h2>
                <div className="space-y-4">
                  <div className="bg-neutral-50 rounded-lg p-6 border border-neutral-200">
                    <h3 className="font-semibold mb-2 text-neutral-900">Within First 2 Weeks:</h3>
                    <p className="text-neutral-700">Full refund available if you decide the program isn't the right fit.</p>
                  </div>

                  <div className="bg-neutral-50 rounded-lg p-6 border border-neutral-200">
                    <h3 className="font-semibold mb-2 text-neutral-900">Weeks 3-4:</h3>
                    <p className="text-neutral-700">75% refund available (₹56,250 of ₹75,000 program fee).</p>
                  </div>

                  <div className="bg-neutral-50 rounded-lg p-6 border border-neutral-200">
                    <h3 className="font-semibold mb-2 text-neutral-900">After Week 4:</h3>
                    <p className="text-neutral-700">No refund available for voluntary withdrawal, as significant resources have been invested in your journey.</p>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-neutral-900">Exceptional Circumstances</h2>
                <p className="text-neutral-700 mb-4">
                  We understand that life can be unpredictable. Refunds may be considered on a case-by-case 
                  basis for exceptional circumstances such as:
                </p>
                <ul className="list-disc pl-6 text-neutral-700 space-y-2 mb-4">
                  <li>Serious medical emergencies</li>
                  <li>Family emergencies or bereavement</li>
                  <li>Job loss or significant financial hardship</li>
                  <li>Relocation due to unforeseen circumstances</li>
                </ul>
                <p className="text-neutral-700 mb-4">
                  All exceptional circumstance refund requests require documentation and are subject to review.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-neutral-900">What Constitutes a "Launch"?</h2>
                <p className="text-neutral-700 mb-4">
                  For the purposes of our refund guarantee, a successful launch includes:
                </p>
                <ul className="list-disc pl-6 text-neutral-700 space-y-2 mb-4">
                  <li>A working product or service available to customers</li>
                  <li>At least one paying customer or confirmed pre-order</li>
                  <li>Active marketing and customer acquisition efforts</li>
                  <li>Completion of Demo Day presentation</li>
                </ul>
                <p className="text-neutral-700 mb-4">
                  The definition of "launch" will be clearly communicated and agreed upon during your 
                  program onboarding and may be adjusted based on your specific business model.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-neutral-900">Refund Process</h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0 mt-1">1</div>
                    <div>
                      <h3 className="font-semibold mb-1 text-neutral-900">Submit Request</h3>
                      <p className="text-neutral-700 text-sm">Email refunds@launch180.com with your refund request and supporting documentation.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0 mt-1">2</div>
                    <div>
                      <h3 className="font-semibold mb-1 text-neutral-900">Review Process</h3>
                      <p className="text-neutral-700 text-sm">Our team will review your case within 5-7 business days.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0 mt-1">3</div>
                    <div>
                      <h3 className="font-semibold mb-1 text-neutral-900">Decision & Processing</h3>
                      <p className="text-neutral-700 text-sm">If approved, refunds will be processed within 10-15 business days to your original payment method.</p>
                    </div>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-neutral-900">Non-Refundable Items</h2>
                <ul className="list-disc pl-6 text-neutral-700 space-y-2">
                  <li>Application and processing fees</li>
                  <li>Third-party service costs (if applicable)</li>
                  <li>Individual mentorship sessions purchased separately</li>
                  <li>Alumni network access fees</li>
                  <li>Post-program support services</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-neutral-900">Alternative Solutions</h2>
                <p className="text-neutral-700 mb-4">
                  Before requesting a refund, consider these alternatives:
                </p>
                <ul className="list-disc pl-6 text-neutral-700 space-y-2 mb-4">
                  <li>Program pause or deferral to the next cohort</li>
                  <li>Adjusted timeline for personal circumstances</li>
                  <li>One-on-one consultation to address specific challenges</li>
                  <li>Payment plan adjustments</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-neutral-900">Contact Us</h2>
                <p className="text-neutral-700 mb-4">
                  For refund requests or questions about this policy:
                </p>
                <div className="bg-neutral-50 rounded-lg p-6 border border-neutral-200">
                  <p className="text-neutral-700 mb-2">
                    <strong>Email:</strong> refunds@launch180.com
                  </p>
                  <p className="text-neutral-700 mb-2">
                    <strong>Support:</strong> support@launch180.com
                  </p>
                  <p className="text-neutral-700 mb-2">
                    <strong>Phone:</strong> +91 98765 43210
                  </p>
                  <p className="text-neutral-700">
                    <strong>Business Hours:</strong> Monday-Friday, 10 AM - 6 PM IST
                  </p>
                </div>
              </section>

              <section className="mb-8">
                <div className="bg-primary/10 rounded-lg p-6 border border-primary/20">
                  <h3 className="text-lg font-semibold mb-3 text-primary">Our Promise</h3>
                  <p className="text-neutral-700">
                    We're invested in your success, not just your payment. Our refund policy reflects our 
                    confidence that Launch 180 will help you build and launch your startup. We're here to 
                    support you every step of the way.
                  </p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default RefundPolicy;