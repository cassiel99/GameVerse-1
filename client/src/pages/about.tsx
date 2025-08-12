import { SEOHead } from '@/components/seo-head';

export default function AboutPage() {
  return (
    <div className="min-h-screen py-8">
      <SEOHead
        title="About Us - DomenDomen"
        description="Learn about DomenDomen, your trusted source for Steam game reviews, analysis, and gaming insights."
        keywords="about domendomen, gaming website, steam game reviews, gaming community"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About DomenDomen</h1>
          <p className="text-xl text-gray-300">Your premier destination for Steam game reviews and analysis</p>
        </div>

        <div className="space-y-12">
          {/* Mission */}
          <section className="bg-gaming-surface border border-gaming-border rounded-xl p-8">
            <h2 className="text-3xl font-bold mb-6 text-center">Our Mission</h2>
            <p className="text-gray-300 text-lg leading-relaxed text-center max-w-3xl mx-auto">
              At DomenDomen, we're passionate about helping gamers discover their next favorite title. Our mission is to provide honest, 
              comprehensive reviews and analysis of Steam games, from blockbuster releases to hidden indie gems. We believe every gamer 
              deserves to make informed decisions about their gaming investments.
            </p>
          </section>

          {/* What We Do */}
          <section>
            <h2 className="text-3xl font-bold mb-8 text-center">What We Do</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="text-center p-6">
                <div className="bg-steam-blue w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-star text-white text-2xl"></i>
                </div>
                <h3 className="text-xl font-bold mb-3">Expert Reviews</h3>
                <p className="text-gray-300">In-depth analysis of gameplay, graphics, story, and overall value for money.</p>
              </div>
              
              <div className="text-center p-6">
                <div className="bg-steam-blue w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-users text-white text-2xl"></i>
                </div>
                <h3 className="text-xl font-bold mb-3">Community Reviews</h3>
                <p className="text-gray-300">Real feedback from our gaming community with verified purchase reviews.</p>
              </div>
              
              <div className="text-center p-6">
                <div className="bg-steam-blue w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-newspaper text-white text-2xl"></i>
                </div>
                <h3 className="text-xl font-bold mb-3">Gaming News</h3>
                <p className="text-gray-300">Latest updates, releases, and industry insights to keep you informed.</p>
              </div>
            </div>
          </section>

          {/* Our Values */}
          <section className="bg-gaming-surface border border-gaming-border rounded-xl p-8">
            <h2 className="text-3xl font-bold mb-6">Our Values</h2>
            <div className="space-y-6">
              <div className="flex items-start">
                <i className="fas fa-check-circle text-steam-blue mt-1 mr-4 flex-shrink-0"></i>
                <div>
                  <h3 className="text-xl font-bold mb-2">Honesty & Transparency</h3>
                  <p className="text-gray-300">We provide unbiased reviews, clearly stating both positives and negatives of every game we cover.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <i className="fas fa-heart text-steam-blue mt-1 mr-4 flex-shrink-0"></i>
                <div>
                  <h3 className="text-xl font-bold mb-2">Community First</h3>
                  <p className="text-gray-300">Our gaming community is at the heart of everything we do, from reviews to recommendations.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <i className="fas fa-shield-alt text-steam-blue mt-1 mr-4 flex-shrink-0"></i>
                <div>
                  <h3 className="text-xl font-bold mb-2">Quality & Accuracy</h3>
                  <p className="text-gray-300">Every review undergoes thorough testing and analysis to ensure accuracy and depth.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Featured Games */}
          <section>
            <h2 className="text-3xl font-bold mb-8 text-center">Currently Featured Games</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gaming-surface border border-gaming-border rounded-lg p-6">
                <h3 className="text-xl font-bold mb-2">War Thunder</h3>
                <p className="text-gray-300">Comprehensive military combat simulation with over 2,500 vehicles across air, land, and sea battles.</p>
              </div>
              
              <div className="bg-gaming-surface border border-gaming-border rounded-lg p-6">
                <h3 className="text-xl font-bold mb-2">The Messenger</h3>
                <p className="text-gray-300">Time-traveling ninja adventure that evolves from platformer to Metroidvania masterpiece.</p>
              </div>
              
              <div className="bg-gaming-surface border border-gaming-border rounded-lg p-6">
                <h3 className="text-xl font-bold mb-2">SUPERVIVE</h3>
                <p className="text-gray-300">Action battle royale with unique hunters, endless builds, and fast-paced aerial combat.</p>
              </div>
              
              <div className="bg-gaming-surface border border-gaming-border rounded-lg p-6">
                <h3 className="text-xl font-bold mb-2">Stronghold Crusader</h3>
                <p className="text-gray-300">Classic RTS featuring medieval castle building and siege warfare during the Crusades era.</p>
              </div>
            </div>
          </section>

          {/* Join Us */}
          <section className="bg-steam-dark rounded-xl p-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Join Our Community</h2>
            <p className="text-gray-300 mb-6 text-lg">
              Become part of the DomenDomen gaming community. Share your reviews, discover new games, and connect with fellow gamers.
            </p>
            <div className="flex justify-center space-x-4">
              <a href="#" className="text-gray-400 hover:text-steam-blue transition duration-300">
                <i className="fab fa-discord text-2xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-steam-blue transition duration-300">
                <i className="fab fa-twitter text-2xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-steam-blue transition duration-300">
                <i className="fab fa-youtube text-2xl"></i>
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
