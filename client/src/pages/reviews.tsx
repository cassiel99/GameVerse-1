import { PlayerReview } from '@/components/player-review';
import { SEOHead } from '@/components/seo-head';
import { PLAYER_REVIEWS } from '@/lib/games-data';

export default function ReviewsPage() {
  return (
    <div className="min-h-screen py-8">
      <SEOHead
        title="Game Reviews - DomenDomen"
        description="Read comprehensive game reviews from our community and expert analysis of the latest Steam games."
        keywords="game reviews, steam reviews, gaming community, player reviews"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Game Reviews</h1>
          <p className="text-xl text-gray-300">Honest reviews from our gaming community and expert analysis</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PLAYER_REVIEWS.map((review) => (
            <PlayerReview key={review.id} review={review} />
          ))}
        </div>
      </div>
    </div>
  );
}
