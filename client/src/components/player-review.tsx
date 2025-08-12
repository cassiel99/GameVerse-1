interface PlayerReviewProps {
  review: {
    id: string;
    gameId?: string;
    playerName: string;
    playerAvatar: string;
    rating: number;
    review: string;
    hoursPlayed?: number | null;
    verified: boolean;
    memberSince?: string;
  };
}

export function PlayerReview({ review }: PlayerReviewProps) {
  return (
    <div className="bg-gaming-surface border border-gaming-border rounded-xl p-6 hover:border-steam-blue transition duration-300">
      <div className="flex items-center mb-4">
        <img 
          src={review.playerAvatar} 
          alt={`${review.playerName} avatar`} 
          className="w-12 h-12 rounded-full mr-3" 
        />
        <div>
          <h4 className="font-semibold">{review.playerName}</h4>
          <div className="flex items-center">
            <div className="flex items-center mr-3">
              {[...Array(5)].map((_, i) => (
                <i 
                  key={i}
                  className={`fas fa-star text-sm ${
                    i < Math.floor(review.rating) ? 'text-yellow-500' : 'text-gray-600'
                  }`}
                ></i>
              ))}
            </div>
            <span className="text-sm text-gray-300">
              {review.gameId && review.gameId !== 'general' ? review.gameId : 'DomenDomen User'}
            </span>
          </div>
        </div>
      </div>
      <p className="text-gray-300 mb-4">{review.review}</p>
      <div className="flex items-center justify-between text-sm text-gray-400">
        <span>{review.verified ? 'Verified Purchase' : 'Active User'}</span>
        <span>
          {review.hoursPlayed ? `${review.hoursPlayed} hours played` : review.memberSince ? `${review.memberSince} member` : 'Community Member'}
        </span>
      </div>
    </div>
  );
}
