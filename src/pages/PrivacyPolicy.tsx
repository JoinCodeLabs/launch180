import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowLeft } from "lucide-react";
import { useEffect } from "react";
import { Link } from "react-router-dom";

const PrivacyPolicy = () => {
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
              <h1 className="text-4xl font-bold mb-4 text-neutral-900">Privacy Policy</h1>
              <p className="text-neutral-600">Last updated: December 2024</p>
            </div>

            {/* Content */}
            <div className="prose prose-neutral max-w-none">
              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-neutral-900">1. Information We Collect</h2>
                <p className="text-neutral-700 mb-4">
                  Launch 180 collects information you provide directly to us, such as when you create an account, 
                  apply to our program, or communicate with us.
                </p>
                <ul className="list-disc pl-6 text-neutral-700 space-y-2">
                  <li>Personal information (name, email address, phone number)</li>
                  <li>Professional information (company, role, experience)</li>
                  <li>Application materials (startup ideas, business plans)</li>
                  <li>Communication records and feedback</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-neutral-900">2. How We Use Your Information</h2>
                <p className="text-neutral-700 mb-4">
                  We use the information we collect to:
                </p>
                <ul className="list-disc pl-6 text-neutral-700 space-y-2">
                  <li>Process and evaluate program applications</li>
                  <li>Provide mentorship and educational services</li>
                  <li>Communicate program updates and opportunities</li>
                  <li>Improve our services and user experience</li>
                  <li>Comply with legal obligations</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-neutral-900">3. Information Sharing</h2>
                <p className="text-neutral-700 mb-4">
                  We do not sell, trade, or otherwise transfer your personal information to third parties without 
                  your consent, except as described in this policy:
                </p>
                <ul className="list-disc pl-6 text-neutral-700 space-y-2">
                  <li>With mentors and program facilitators for educational purposes</li>
                  <li>With service providers who assist in program delivery</li>
                  <li>When required by law or to protect our rights</li>
                  <li>With your explicit consent for networking opportunities</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-neutral-900">4. Data Security</h2>
                <p className="text-neutral-700 mb-4">
                  We implement appropriate security measures to protect your personal information against 
                  unauthorized access, alteration, disclosure, or destruction. However, no method of transmission 
                  over the Internet is 100% secure.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-neutral-900">5. Your Rights</h2>
                <p className="text-neutral-700 mb-4">
                  You have the right to:
                </p>
                <ul className="list-disc pl-6 text-neutral-700 space-y-2">
                  <li>Access and update your personal information</li>
                  <li>Request deletion of your data</li>
                  <li>Opt-out of marketing communications</li>
                  <li>Request a copy of your data</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-neutral-900">6. Cookies and Tracking</h2>
                <p className="text-neutral-700 mb-4">
                  We use cookies and similar technologies to enhance your experience, analyze usage, 
                  and improve our services. You can control cookie settings through your browser.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-neutral-900">7. Changes to This Policy</h2>
                <p className="text-neutral-700 mb-4">
                  We may update this Privacy Policy from time to time. We will notify you of any changes 
                  by posting the new Privacy Policy on this page and updating the "Last updated" date.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-neutral-900">8. Contact Us</h2>
                <p className="text-neutral-700 mb-4">
                  If you have any questions about this Privacy Policy, please contact us:
                </p>
                <div className="bg-neutral-50 rounded-lg p-6 border border-neutral-200">
                  <p className="text-neutral-700 mb-2">
                    <strong>Email:</strong> privacy@launch180.com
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

export default PrivacyPolicy;