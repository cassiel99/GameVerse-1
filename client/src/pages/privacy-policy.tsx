import { SEOHead } from '@/components/seo-head';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen py-8">
      <SEOHead
        title="Privacy Policy - DomenDomen"
        description="Read our privacy policy to understand how we collect, use, and protect your personal information."
        keywords="privacy policy, data protection, gdpr, user privacy"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-gray-300">Last updated: January 9, 2025</p>
        </div>

        <div className="bg-gaming-surface border border-gaming-border rounded-xl p-8 space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4">1. Information We Collect</h2>
            <div className="space-y-4 text-gray-300">
              <p>We collect information you provide directly to us, such as when you:</p>
              <ul className="list-disc list-inside ml-4 space-y-2">
                <li>Create an account or profile</li>
                <li>Subscribe to our newsletter</li>
                <li>Submit reviews or comments</li>
                <li>Contact us for support</li>
                <li>Participate in surveys or promotions</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">2. How We Use Your Information</h2>
            <div className="space-y-4 text-gray-300">
              <p>We use the information we collect to:</p>
              <ul className="list-disc list-inside ml-4 space-y-2">
                <li>Provide, maintain, and improve our services</li>
                <li>Send you newsletters and updates (with your consent)</li>
                <li>Respond to your comments and questions</li>
                <li>Analyze usage patterns to improve user experience</li>
                <li>Comply with legal obligations</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">3. Information Sharing</h2>
            <div className="space-y-4 text-gray-300">
              <p>We do not sell, trade, or otherwise transfer your personal information to third parties except:</p>
              <ul className="list-disc list-inside ml-4 space-y-2">
                <li>With your explicit consent</li>
                <li>To trusted service providers who assist in operating our website</li>
                <li>When required by law or to protect our rights</li>
                <li>In connection with a business transfer or acquisition</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">4. Data Security</h2>
            <div className="space-y-4 text-gray-300">
              <p>
                We implement appropriate security measures to protect your personal information against unauthorized access, 
                alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">5. Cookies and Tracking</h2>
            <div className="space-y-4 text-gray-300">
              <p>We use cookies and similar tracking technologies to:</p>
              <ul className="list-disc list-inside ml-4 space-y-2">
                <li>Remember your preferences and settings</li>
                <li>Analyze website traffic and usage patterns</li>
                <li>Provide personalized content and advertisements</li>
                <li>Improve website functionality</li>
              </ul>
              <p>You can control cookie preferences through your browser settings.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">6. Your Rights (GDPR)</h2>
            <div className="space-y-4 text-gray-300">
              <p>If you are a European resident, you have the right to:</p>
              <ul className="list-disc list-inside ml-4 space-y-2">
                <li>Access your personal data</li>
                <li>Correct inaccurate information</li>
                <li>Delete your personal data</li>
                <li>Restrict processing of your data</li>
                <li>Data portability</li>
                <li>Object to processing</li>
                <li>Withdraw consent</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">7. Age Restrictions</h2>
            <div className="space-y-4 text-gray-300">
              <p>
                Our website is intended for users aged 18 and older. We do not knowingly collect personal information 
                from individuals under 18 years of age. If you believe we have collected information from a minor, 
                please contact us immediately.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">8. International Data Transfers</h2>
            <div className="space-y-4 text-gray-300">
              <p>
                Your information may be transferred to and processed in countries other than your own. We ensure 
                appropriate safeguards are in place to protect your data during international transfers.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">9. Changes to This Policy</h2>
            <div className="space-y-4 text-gray-300">
              <p>
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting 
                the new policy on this page and updating the "Last updated" date.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">10. Contact Information</h2>
            <div className="space-y-4 text-gray-300">
              <p>If you have questions about this Privacy Policy, please contact us:</p>
              <div className="bg-gaming-dark border border-gaming-border rounded-lg p-4 mt-4">
                <p><strong>Email:</strong> <a href="mailto:privacy@domendomen.com" className="text-steam-blue hover:underline">privacy@domendomen.com</a></p>
                <p><strong>Address:</strong> Gaming District, Tech City</p>
                <p><strong>Phone:</strong> <a href="tel:+1234567890" className="text-steam-blue hover:underline">+1 (234) 567-890</a></p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
