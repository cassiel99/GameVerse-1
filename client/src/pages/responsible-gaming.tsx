import SEOHead from '@/components/seo-head';
import { Button } from '@/components/ui/button';

export default function ResponsibleGamingPage() {
  return (
    <div className="min-h-screen bg-gaming-dark text-white">
      <SEOHead 
        title="Responsible Gaming - Play Safely | DomenDomen"
        description="Learn about responsible gaming practices, warning signs of gaming addiction, and resources for help and support."
        keywords="responsible gaming, gaming addiction, mental health, gaming safety, support resources"
      />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-8">Responsible Gaming</h1>
        
        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4">Gaming Should Be Fun</h2>
            <p className="text-gray-300 mb-4">
              Gaming is meant to be an enjoyable form of entertainment. At DomenDomen, we promote responsible gaming practices to ensure your gaming experience remains positive and healthy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Warning Signs</h2>
            <p className="text-gray-300 mb-4">
              Be aware of these potential warning signs of problematic gaming:
            </p>
            <ul className="list-disc pl-6 text-gray-300 space-y-2">
              <li>Gaming for extended periods without breaks</li>
              <li>Neglecting work, school, or social responsibilities</li>
              <li>Feeling anxious or irritable when unable to game</li>
              <li>Lying about time spent gaming</li>
              <li>Physical symptoms like headaches or eye strain</li>
              <li>Changes in sleep patterns or appetite</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Healthy Gaming Tips</h2>
            <ul className="list-disc pl-6 text-gray-300 space-y-2">
              <li>Set time limits for gaming sessions</li>
              <li>Take regular breaks every hour</li>
              <li>Maintain a balance with other activities</li>
              <li>Keep gaming areas well-lit and comfortable</li>
              <li>Stay hydrated and eat regular meals</li>
              <li>Communicate with friends and family about your gaming</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Getting Help</h2>
            <p className="text-gray-300 mb-6">
              If you or someone you know is struggling with gaming-related issues, help is available:
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gaming-surface p-6 rounded-lg border border-gaming-border">
                <h3 className="text-xl font-bold mb-3">International Resources</h3>
                <ul className="text-gray-300 space-y-2">
                  <li>Game Quitters: <a href="https://gamequitters.com" className="text-steam-blue hover:underline">gamequitters.com</a></li>
                  <li>Computer Gaming Addicts Anonymous: <a href="https://cgaa.info" className="text-steam-blue hover:underline">cgaa.info</a></li>
                </ul>
              </div>
              
              <div className="bg-gaming-surface p-6 rounded-lg border border-gaming-border">
                <h3 className="text-xl font-bold mb-3">Crisis Support</h3>
                <ul className="text-gray-300 space-y-2">
                  <li>Mental Health Emergency: Contact local emergency services</li>
                  <li>Crisis Text Line: Text HOME to 741741</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Self-Assessment Tools</h2>
            <p className="text-gray-300 mb-4">
              Consider using these tools to evaluate your gaming habits:
            </p>
            <div className="bg-gaming-surface p-6 rounded-lg border border-gaming-border">
              <Button asChild className="bg-steam-blue hover:bg-blue-600 text-white border-0 font-semibold">
                <a href="https://www.igdt-10.org" target="_blank" rel="noopener noreferrer">
                  Take the Gaming Disorder Test
                </a>
              </Button>
            </div>
          </section>

          <section className="bg-yellow-900 border border-yellow-600 p-6 rounded-lg">
            <h2 className="text-2xl font-bold mb-4 text-yellow-400">Age Restrictions</h2>
            <p className="text-gray-300 mb-2">
              This website is intended for users 18 years and older. Gaming content may contain:
            </p>
            <ul className="list-disc pl-6 text-gray-300 space-y-1">
              <li>Violence and combat scenarios</li>
              <li>Mature themes and language</li>
              <li>Online interactions with other players</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}