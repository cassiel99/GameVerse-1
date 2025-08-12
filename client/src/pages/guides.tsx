import { SEOHead } from '@/components/seo-head';

export default function GuidesPage() {
  const guides = [
    {
      id: 1,
      title: "War Thunder Beginner's Guide: Getting Started",
      description: "Complete guide for new players covering basic controls, vehicle types, and essential gameplay tips.",
      difficulty: "Beginner",
      readTime: "15 min read",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200"
    },
    {
      id: 2,
      title: "The Messenger: Complete Walkthrough",
      description: "Step-by-step walkthrough covering both the platformer and Metroidvania sections with all secrets revealed.",
      difficulty: "Intermediate",
      readTime: "25 min read",
      image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200"
    },
    {
      id: 3,
      title: "SUPERVIVE: Best Hunter Builds and Strategies",
      description: "Optimize your gameplay with the best hunter combinations, relic builds, and winning strategies.",
      difficulty: "Advanced",
      readTime: "20 min read",
      image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200"
    },
    {
      id: 4,
      title: "Stronghold Crusader: Castle Building Tips",
      description: "Master the art of medieval castle construction and defensive strategies in this classic RTS.",
      difficulty: "Intermediate",
      readTime: "18 min read",
      image: "https://images.unsplash.com/photo-1549388604-817d15aa0110?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200"
    }
  ];

  return (
    <div className="min-h-screen py-8">
      <SEOHead
        title="Game Guides - DomenDomen"
        description="Comprehensive game guides, walkthroughs, and tips for Steam games including War Thunder, The Messenger, SUPERVIVE, and more."
        keywords="game guides, walkthroughs, gaming tips, steam game guides"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Game Guides</h1>
          <p className="text-xl text-gray-300">Master your favorite games with our comprehensive guides and tips</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {guides.map((guide) => (
            <div key={guide.id} className="bg-gaming-surface border border-gaming-border rounded-xl overflow-hidden hover:border-steam-blue transition duration-300">
              <img 
                src={guide.image} 
                alt={guide.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center mb-3 space-x-3">
                  <span className={`text-xs px-2 py-1 rounded font-semibold ${
                    guide.difficulty === 'Beginner' ? 'bg-green-600 text-white' :
                    guide.difficulty === 'Intermediate' ? 'bg-yellow-600 text-white' :
                    'bg-red-600 text-white'
                  }`}>
                    {guide.difficulty}
                  </span>
                  <span className="text-gray-400 text-sm">{guide.readTime}</span>
                </div>
                <h2 className="text-xl font-bold mb-3 hover:text-steam-blue transition duration-300">
                  {guide.title}
                </h2>
                <p className="text-gray-300 mb-4">{guide.description}</p>
                <button className="text-steam-blue hover:underline font-medium">
                  Read Guide <i className="fas fa-arrow-right ml-1"></i>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
