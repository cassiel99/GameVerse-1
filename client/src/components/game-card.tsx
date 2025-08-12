import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import type { Game } from '@/lib/games-data';

interface GameCardProps {
  game: Game;
}

export function GameCard({ game }: GameCardProps) {
  return (
    <div className="bg-steam-dark rounded-xl overflow-hidden border border-gaming-border hover:border-steam-blue transition duration-300 group">
      <img 
        src={game.imageUrl} 
        alt={`${game.title} - Gaming screenshot`} 
        className="w-full h-48 object-cover" 
      />
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-2xl font-bold">{game.title}</h3>
          <div className="flex items-center">
            <i className="fas fa-star text-yellow-500 mr-1"></i>
            <span className="text-steam-blue font-semibold">{game.rating}/10</span>
          </div>
        </div>
        <p className="text-gray-300 mb-4 line-clamp-3">{game.description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {game.tags.slice(0, 4).map((tag, index) => (
            <span 
              key={tag} 
              className={`text-xs px-2 py-1 rounded font-medium transition-colors ${
                index === 0 
                  ? 'bg-steam-blue text-white' 
                  : 'bg-gaming-surface border border-gaming-border text-gray-300 hover:bg-gaming-border'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex gap-3">
          <Button asChild className="flex-1 bg-steam-blue hover:bg-blue-600 text-white border-0 font-semibold">
            <a href={game.steamUrl} target="_blank" rel="noopener noreferrer">
              <i className="fab fa-steam mr-2"></i>View on Steam
            </a>
          </Button>
          <Button asChild className="flex-1 bg-steam-blue text-white hover:bg-blue-600 font-semibold border-0">
            <Link href={`/games/${game.id}`}>
              Read Review
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
