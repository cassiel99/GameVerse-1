import { SEOHead } from '@/components/seo-head';

export default function TermsOfUsePage() {
  return (
    <div className="min-h-screen py-8">
      <SEOHead
        title="Terms of Use - DomenDomen"
        description="Read our terms of use to understand the rules and guidelines for using our gaming review website."
        keywords="terms of use, terms of service, website rules, user agreement"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Terms of Use</h1>
          <p className="text-gray-300">Last updated: January 9, 2025</p>
        </div>

        <div className="bg-gaming-surface border border-gaming-border rounded-xl p-8 space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
            <p className="text-gray-300">
              By accessing and using DomenDomen ("the website"), you accept and agree to be bound by the terms and 
              provision of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">2. Age Requirement</h2>
            <p className="text-gray-300">
              This website is intended for users who are 18 years of age or older. By using this website, you represent 
              and warrant that you are at least 18 years old. We reserve the right to verify your age at any time.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">3. Use License</h2>
            <div className="space-y-4 text-gray-300">
              <p>Permission is granted to temporarily download one copy of the materials on DomenDomen for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:</p>
              <ul className="list-disc list-inside ml-4 space-y-2">
                <li>Modify or copy the materials</li>
                <li>Use the materials for any commercial purpose</li>
                <li>Attempt to decompile or reverse engineer any software</li>
                <li>Remove any copyright or other proprietary notations</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">4. User-Generated Content</h2>
            <div className="space-y-4 text-gray-300">
              <p>By submitting content to our website (reviews, comments, etc.), you:</p>
              <ul className="list-disc list-inside ml-4 space-y-2">
                <li>Grant us a non-exclusive, worldwide, royalty-free license to use, modify, and display your content</li>
                <li>Warrant that you own the content or have permission to submit it</li>
                <li>Agree that your content does not violate any laws or third-party rights</li>
                <li>Understand that we may remove content at our discretion</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">5. Prohibited Uses</h2>
            <div className="space-y-4 text-gray-300">
              <p>You may not use our website:</p>
              <ul className="list-disc list-inside ml-4 space-y-2">
                <li>For any unlawful purpose or to solicit others to perform unlawful acts</li>
                <li>To violate any international, federal, provincial, or state regulations, rules, laws, or local ordinances</li>
                <li>To infringe upon or violate our intellectual property rights or the intellectual property rights of others</li>
                <li>To harass, abuse, insult, harm, defame, slander, disparage, intimidate, or discriminate</li>
                <li>To submit false or misleading information</li>
                <li>To upload or transmit viruses or any other type of malicious code</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">6. Gaming Content Disclaimer</h2>
            <p className="text-gray-300">
              This website contains reviews and discussions about video games, including games that may feature violence, 
              mature themes, or other content unsuitable for minors. We provide content ratings and age recommendations 
              as guidance, but parents and guardians are responsible for monitoring their children's gaming activities.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">7. Third-Party Links</h2>
            <p className="text-gray-300">
              Our website may contain links to third-party websites, including Steam and other gaming platforms. We are 
              not responsible for the content, privacy policies, or practices of these external sites. We encourage you 
              to review the terms and privacy policies of any third-party sites you visit.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">8. Disclaimer</h2>
            <div className="space-y-4 text-gray-300">
              <p>The materials on DomenDomen are provided on an 'as is' basis. DomenDomen makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.</p>
              <p>Game reviews and ratings are subjective opinions and may not reflect your personal gaming preferences.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">9. Limitations</h2>
            <p className="text-gray-300">
              In no event shall DomenDomen or its suppliers be liable for any damages (including, without limitation, 
              damages for loss of data or profit, or due to business interruption) arising out of the use or inability 
              to use the materials on DomenDomen's website, even if DomenDomen or an authorized representative has been 
              notified orally or in writing of the possibility of such damage.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">10. Governing Law</h2>
            <p className="text-gray-300">
              These terms and conditions are governed by and construed in accordance with the laws of the jurisdiction 
              in which DomenDomen operates and you irrevocably submit to the exclusive jurisdiction of the courts in 
              that state or location.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">11. Contact Information</h2>
            <div className="space-y-4 text-gray-300">
              <p>If you have any questions about these Terms of Use, please contact us:</p>
              <div className="bg-gaming-dark border border-gaming-border rounded-lg p-4 mt-4">
                <p><strong>Email:</strong> <a href="mailto:legal@domendomen.com" className="text-steam-blue hover:underline">legal@domendomen.com</a></p>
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
