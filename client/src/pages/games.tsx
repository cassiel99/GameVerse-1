import { useState } from 'react';
import { GameCard } from '@/components/game-card';
import { SEOHead } from '@/components/seo-head';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { GAMES } from '@/lib/games-data';

export default function GamesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState('');

  const allTags = Array.from(new Set(GAMES.flatMap(game => game.tags)));
  
  const filteredGames = GAMES.filter(game => {
    const matchesSearch = game.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         game.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTag = !selectedTag || game.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  return (
    <div className="min-h-screen py-8">
      <SEOHead
        title="Steam Games Collection - DomenDomen"
        description="Browse our comprehensive collection of Steam games including War Thunder, The Messenger, SUPERVIVE, and Stronghold Crusader with detailed reviews and analysis."
        keywords="steam games collection, game library, war thunder, the messenger, supervive, stronghold crusader"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Steam Games Collection</h1>
          <p className="text-xl text-gray-300">Discover amazing games with expert reviews and community ratings</p>
        </div>

        {/* Filters */}
        <div className="mb-8 space-y-4 md:space-y-0 md:flex md:items-center md:space-x-4">
          <div className="flex-1">
            <Input
              placeholder="Search games..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-gaming-surface border-gaming-border text-white"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              onClick={() => setSelectedTag('')}
              className={`text-sm font-semibold border-0 transition-colors ${
                selectedTag === '' 
                  ? 'bg-blue-600 text-white hover:bg-blue-700' 
                  : 'bg-steam-blue text-white hover:bg-blue-600'
              }`}
            >
              All
            </Button>
            {allTags.slice(0, 6).map((tag) => (
              <Button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`text-sm font-semibold border-0 transition-colors ${
                  selectedTag === tag 
                    ? 'bg-blue-600 text-white hover:bg-blue-700' 
                    : 'bg-steam-blue text-white hover:bg-blue-600'
                }`}
              >
                {tag}
              </Button>
            ))}
          </div>
        </div>

        {/* Results */}
        <div className="mb-4 text-gray-300">
          Showing {filteredGames.length} game{filteredGames.length !== 1 ? 's' : ''}
          {searchTerm && ` matching "${searchTerm}"`}
          {selectedTag && ` tagged with "${selectedTag}"`}
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>

        {filteredGames.length === 0 && (
          <div className="text-center py-12">
            <i className="fas fa-search text-4xl text-gray-400 mb-4"></i>
            <h3 className="text-xl font-bold mb-2">No games found</h3>
            <p className="text-gray-400">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}
