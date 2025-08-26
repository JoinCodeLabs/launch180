import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowLeft } from "lucide-react";
import { useEffect } from "react";
import { Link } from "react-router-dom";

const TermsOfService = () => {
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
              <h1 className="text-4xl font-bold mb-4 text-neutral-900">Terms of Service</h1>
              <p className="text-neutral-600">Last updated: December 2024</p>
            </div>

            {/* Content */}
            <div className="prose prose-neutral max-w-none">
              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-neutral-900">1. Acceptance of Terms</h2>
                <p className="text-neutral-700 mb-4">
                  By accessing and using Launch 180's services, you accept and agree to be bound by the terms 
                  and provision of this agreement. If you do not agree to abide by the above, please do not 
                  use this service.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-neutral-900">2. Program Description</h2>
                <p className="text-neutral-700 mb-4">
                  Launch 180 is a 24-week accelerator program designed to help founders build and launch 
                  their startup ideas. The program includes:
                </p>
                <ul className="list-disc pl-6 text-neutral-700 space-y-2">
                  <li>Weekly mentorship sessions</li>
                  <li>Technical development support</li>
                  <li>Business guidance and strategy</li>
                  <li>Access to investor networks</li>
                  <li>Demo Day presentation opportunity</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-neutral-900">3. Eligibility and Application</h2>
                <p className="text-neutral-700 mb-4">
                  To be eligible for Launch 180:
                </p>
                <ul className="list-disc pl-6 text-neutral-700 space-y-2">
                  <li>You must be 18 years or older</li>
                  <li>Have a valid startup idea or early-stage business</li>
                  <li>Commit to the full 24-week program duration</li>
                  <li>Meet time commitment requirements (15-25 hours per week)</li>
                  <li>Pass our application and interview process</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-neutral-900">4. Program Fees and Equity</h2>
                <p className="text-neutral-700 mb-4">
                  Program investment includes:
                </p>
                <ul className="list-disc pl-6 text-neutral-700 space-y-2">
                  <li>Program fee: ₹75,000 (payable in installments)</li>
                  <li>Equity stake: 3% of your company</li>
                  <li>Payment must be completed before program commencement</li>
                  <li>Equity transfer to be completed within 30 days of program start</li>
                </ul>
                <p className="text-neutral-700 mt-4">
                  <strong>Refund Policy:</strong> Full refund available if you don't launch your product 
                  by the end of the program, subject to completion of all program requirements.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-neutral-900">5. Participant Obligations</h2>
                <p className="text-neutral-700 mb-4">
                  As a program participant, you agree to:
                </p>
                <ul className="list-disc pl-6 text-neutral-700 space-y-2">
                  <li>Attend all scheduled sessions and workshops</li>
                  <li>Complete assignments and milestones on time</li>
                  <li>Provide regular progress updates</li>
                  <li>Respect confidentiality of other participants</li>
                  <li>Follow our code of conduct and community guidelines</li>
                  <li>Give your best effort to launch your product</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-neutral-900">6. Intellectual Property</h2>
                <p className="text-neutral-700 mb-4">
                  You retain full ownership of your startup idea and intellectual property. However:
                </p>
                <ul className="list-disc pl-6 text-neutral-700 space-y-2">
                  <li>Launch 180 receives the agreed equity percentage</li>
                  <li>We may use anonymized case studies for marketing</li>
                  <li>Program materials remain property of Launch 180</li>
                  <li>You grant us limited rights to showcase your progress</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-neutral-900">7. Termination</h2>
                <p className="text-neutral-700 mb-4">
                  Either party may terminate participation under certain conditions:
                </p>
                <ul className="list-disc pl-6 text-neutral-700 space-y-2">
                  <li>Voluntary withdrawal (fees non-refundable after 4 weeks)</li>
                  <li>Breach of terms or code of conduct</li>
                  <li>Failure to meet program requirements</li>
                  <li>Non-payment of fees</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-neutral-900">8. Limitation of Liability</h2>
                <p className="text-neutral-700 mb-4">
                  Launch 180 provides educational services and mentorship but cannot guarantee business 
                  success. Our liability is limited to the program fees paid. We are not responsible for 
                  any indirect, incidental, or consequential damages.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-neutral-900">9. Dispute Resolution</h2>
                <p className="text-neutral-700 mb-4">
                  Any disputes arising from this agreement shall be resolved through:
                </p>
                <ul className="list-disc pl-6 text-neutral-700 space-y-2">
                  <li>Good faith negotiation</li>
                  <li>Mediation if necessary</li>
                  <li>Arbitration under Indian law</li>
                  <li>Mumbai jurisdiction for legal proceedings</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-neutral-900">10. Changes to Terms</h2>
                <p className="text-neutral-700 mb-4">
                  We reserve the right to modify these terms at any time. Participants will be notified 
                  of significant changes, and continued participation constitutes acceptance of updated terms.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-neutral-900">11. Contact Information</h2>
                <p className="text-neutral-700 mb-4">
                  For questions about these Terms of Service, contact:
                </p>
                <div className="bg-neutral-50 rounded-lg p-6 border border-neutral-200">
                  <p className="text-neutral-700 mb-2">
                    <strong>Email:</strong> legal@launch180.com
                  </p>
                  <p className="text-neutral-700 mb-2">
                    <strong>Address:</strong> Launch 180, Mumbai, India
                  </p>
                  <p className="text-neutral-700">
                    <strong>Phone:</strong> +91 98765 43210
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

export default TermsOfService;