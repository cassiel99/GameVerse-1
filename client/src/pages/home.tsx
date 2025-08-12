import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { GameCard } from '@/components/game-card';
import { PlayerReview } from '@/components/player-review';
import { SEOHead } from '@/components/seo-head';
import { GAMES, PLAYER_REVIEWS } from '@/lib/games-data';

export default function HomePage() {
  const featuredGames = GAMES;
  const playerReviews = PLAYER_REVIEWS;

  return (
    <div className="min-h-screen">
      <SEOHead
        title="DomenDomen - Premier Steam Game Reviews & Analysis"
        description="Discover in-depth reviews and analysis of the best Steam games including War Thunder, The Messenger, SUPERVIVE, and Stronghold Crusader. Your trusted gaming review destination."
        keywords="steam games, game reviews, gaming, war thunder, the messenger, supervive, stronghold crusader, gaming analysis"
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-steam-dark via-gaming-dark to-black"></div>
        <div 
          className="absolute inset-0 opacity-10" 
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')",
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        ></div>
        
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Premier <span className="text-steam-blue">Steam Game</span> Reviews
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Discover in-depth analysis and expert reviews of the hottest Steam games. From epic battles to indie gems, we cover it all.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-steam-blue hover:bg-blue-600 text-white border-0 font-semibold">
                <Link href="#featured-games">
                  <i className="fas fa-play mr-2"></i>
                  Explore Games
                </Link>
              </Button>
              <Button asChild size="lg" className="bg-steam-blue text-white hover:bg-blue-600 font-semibold border-0">
                <Link href="/reviews">
                  <i className="fas fa-star mr-2"></i>
                  Read Reviews
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Games Section */}
      <section id="featured-games" className="py-16 bg-gaming-surface">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Steam Games</h2>
            <p className="text-xl text-gray-300">Hand-picked games with comprehensive reviews and analysis</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredGames.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        </div>
      </section>

      {/* Player Reviews Section */}
      <section className="py-16 bg-gaming-dark">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Players Are Saying</h2>
            <p className="text-xl text-gray-300">Real reviews from our gaming community</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {playerReviews.map((review) => (
              <PlayerReview key={review.id} review={review} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-gaming-surface">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose DomenDomen?</h2>
            <p className="text-xl text-gray-300">Your trusted destination for Steam game analysis</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-steam-blue w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-search text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold mb-3">In-Depth Analysis</h3>
              <p className="text-gray-300">Comprehensive reviews covering gameplay, graphics, performance, and value for money.</p>
            </div>
            
            <div className="text-center p-6">
              <div className="bg-steam-blue w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-users text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold mb-3">Community Driven</h3>
              <p className="text-gray-300">Real player reviews and ratings from our active gaming community.</p>
            </div>
            
            <div className="text-center p-6">
              <div className="bg-steam-blue w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-clock text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold mb-3">Always Updated</h3>
              <p className="text-gray-300">Latest game releases, updates, and industry news delivered fresh daily.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-steam-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Stay Updated</h2>
          <p className="text-xl text-gray-300 mb-8">Get the latest game reviews and industry news delivered to your inbox</p>
          
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 px-4 py-3 bg-gaming-surface border border-gaming-border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-steam-blue" 
              required 
            />
            <Button type="submit" className="bg-steam-blue hover:bg-blue-600 text-white font-semibold border-0">
              Subscribe
            </Button>
          </form>
          
          <p className="text-sm text-gray-400 mt-4">
            No spam, unsubscribe at any time. Read our <Link href="/privacy-policy" className="text-steam-blue hover:underline">Privacy Policy</Link>.
          </p>
        </div>
      </section>
    </div>
  );
}
