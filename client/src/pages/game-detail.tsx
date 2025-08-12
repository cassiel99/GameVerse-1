import { useParams, Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { PlayerReview } from '@/components/player-review';
import { SEOHead } from '@/components/seo-head';
import { GAMES, PLAYER_REVIEWS } from '@/lib/games-data';

export default function GameDetailPage() {
  const { id } = useParams();
  const game = GAMES.find(g => g.id === id);
  const gameReviews = PLAYER_REVIEWS.filter(review => review.gameId === id);

  if (!game) {
    return (
      <div className="min-h-screen py-16 text-center">
        <h1 className="text-4xl font-bold mb-4">Game Not Found</h1>
        <p className="text-gray-400 mb-8">The game you're looking for doesn't exist.</p>
        <Button asChild className="bg-steam-blue hover:bg-blue-600 text-white font-semibold border-0">
          <Link href="/games">Browse All Games</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <SEOHead
        title={`${game.title} Review - DomenDomen`}
        description={game.longDescription}
        keywords={`${game.title.toLowerCase()}, ${game.tags.join(', ').toLowerCase()}, steam game review`}
        ogImage={game.imageUrl}
      />

      {/* Hero Section */}
      <section className="relative">
        <div className="h-96 bg-cover bg-center relative" style={{ backgroundImage: `url(${game.imageUrl})` }}>
          <div className="absolute inset-0 bg-black opacity-60"></div>
          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-end pb-12">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold mb-4">{game.title}</h1>
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <i className="fas fa-star text-yellow-500 mr-2"></i>
                  <span className="text-2xl font-bold text-steam-blue">{game.rating}/10</span>
                </div>
                <span className="text-gray-300">•</span>
                <span className="text-gray-300">{game.developer}</span>
                <span className="text-gray-300">•</span>
                <span className="text-gray-300">{game.price}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="mb-8">
              <h2 className="text-3xl font-bold mb-4">About This Game</h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">{game.longDescription}</p>
              
              <div className="flex gap-4 mb-8">
                <Button asChild className="bg-steam-blue hover:bg-blue-600">
                  <a href={game.steamUrl} target="_blank" rel="noopener noreferrer">
                    <i className="fab fa-steam mr-2"></i>
                    View on Steam
                  </a>
                </Button>
                <Button asChild className="bg-steam-blue text-white hover:bg-blue-600 font-semibold border-0">
                  <Link href="/games">
                    <i className="fas fa-arrow-left mr-2"></i>
                    Back to Games
                  </Link>
                </Button>
              </div>
            </div>

            {/* Key Features */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Key Features</h2>
              <ul className="space-y-2">
                {game.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <i className="fas fa-check text-steam-blue mt-1 mr-3 flex-shrink-0"></i>
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Screenshots */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Screenshots</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {game.screenshots.map((screenshot, index) => (
                  <img
                    key={index}
                    src={screenshot}
                    alt={`${game.title} screenshot ${index + 1}`}
                    className="rounded-lg border border-gaming-border hover:border-steam-blue transition duration-300"
                  />
                ))}
              </div>
            </div>

            {/* System Requirements */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">System Requirements</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gaming-surface border border-gaming-border rounded-lg p-6">
                  <h3 className="text-lg font-bold mb-3">Minimum</h3>
                  <ul className="space-y-1 text-sm text-gray-300">
                    {game.systemRequirements.minimum.map((req, index) => (
                      <li key={index}>{req}</li>
                    ))}
                  </ul>
                </div>
                <div className="bg-gaming-surface border border-gaming-border rounded-lg p-6">
                  <h3 className="text-lg font-bold mb-3">Recommended</h3>
                  <ul className="space-y-1 text-sm text-gray-300">
                    {game.systemRequirements.recommended.map((req, index) => (
                      <li key={index}>{req}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-gaming-surface border border-gaming-border rounded-lg p-6 mb-8">
              <h3 className="text-xl font-bold mb-4">Game Details</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Developer:</span>
                  <span>{game.developer}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Publisher:</span>
                  <span>{game.publisher}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Release Date:</span>
                  <span>{game.releaseDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Price:</span>
                  <span className="text-steam-blue font-semibold">{game.price}</span>
                </div>
              </div>
            </div>

            <div className="bg-gaming-surface border border-gaming-border rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {game.tags.map((tag) => (
                  <span key={tag} className="bg-gray-600 text-white text-xs px-2 py-1 rounded">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Player Reviews */}
        {gameReviews.length > 0 && (
          <div className="mt-12">
            <h2 className="text-3xl font-bold mb-8">Player Reviews</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {gameReviews.map((review) => (
                <PlayerReview key={review.id} review={review} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
