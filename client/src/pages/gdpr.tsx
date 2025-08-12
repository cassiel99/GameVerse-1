import SEOHead from '@/components/seo-head';

export default function GdprPage() {
  return (
    <div className="min-h-screen bg-gaming-dark text-white">
      <SEOHead 
        title="GDPR Compliance - Data Protection Rights | DomenDomen"
        description="Learn about your data protection rights under GDPR and how DomenDomen protects your personal information."
        keywords="GDPR, data protection, privacy rights, data processing, personal information"
      />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-8">GDPR Compliance</h1>
        
        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4">Your Data Protection Rights</h2>
            <p className="text-gray-300 mb-4">
              Under the General Data Protection Regulation (GDPR), you have several rights regarding your personal data:
            </p>
            <ul className="list-disc pl-6 text-gray-300 space-y-2">
              <li><strong>Right to Access:</strong> You have the right to request copies of your personal data.</li>
              <li><strong>Right to Rectification:</strong> You have the right to request correction of inaccurate personal data.</li>
              <li><strong>Right to Erasure:</strong> You have the right to request deletion of your personal data.</li>
              <li><strong>Right to Restrict Processing:</strong> You have the right to request restriction of processing your personal data.</li>
              <li><strong>Right to Data Portability:</strong> You have the right to request transfer of your data to another organization.</li>
              <li><strong>Right to Object:</strong> You have the right to object to processing of your personal data.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">How We Protect Your Data</h2>
            <p className="text-gray-300 mb-4">
              DomenDomen implements appropriate technical and organizational measures to ensure the security of your personal data:
            </p>
            <ul className="list-disc pl-6 text-gray-300 space-y-2">
              <li>Encryption of data in transit and at rest</li>
              <li>Regular security assessments and updates</li>
              <li>Access controls and authentication mechanisms</li>
              <li>Data minimization and purpose limitation principles</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Exercising Your Rights</h2>
            <p className="text-gray-300 mb-4">
              To exercise any of your GDPR rights, please contact us at:
            </p>
            <div className="bg-gaming-surface p-6 rounded-lg border border-gaming-border">
              <p className="text-gray-300">Email: privacy@domendomen.com</p>
              <p className="text-gray-300">Response time: Within 30 days</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Data Processing Lawful Basis</h2>
            <p className="text-gray-300 mb-4">
              We process your personal data based on the following lawful bases:
            </p>
            <ul className="list-disc pl-6 text-gray-300 space-y-2">
              <li><strong>Consent:</strong> For marketing communications and cookies</li>
              <li><strong>Contract:</strong> For account management and service provision</li>
              <li><strong>Legitimate Interest:</strong> For website analytics and security</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}