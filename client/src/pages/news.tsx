import { SEOHead } from '@/components/seo-head';

export default function NewsPage() {
  const newsArticles = [
    {
      id: 1,
      title: "War Thunder Major Update 'Kings of Battle' Released",
      excerpt: "The latest update brings new vehicles, improved graphics, and enhanced gameplay mechanics to the military combat simulation.",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      date: "2025-01-08",
      category: "Updates"
    },
    {
      id: 2,
      title: "SUPERVIVE Reaches 1 Million Players in Global Launch",
      excerpt: "The action battle royale has achieved a major milestone with overwhelmingly positive reviews from the gaming community.",
      image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      date: "2025-01-07",
      category: "Industry News"
    },
    {
      id: 3,
      title: "Steam Winter Sale 2025: Best Gaming Deals",
      excerpt: "Our picks for the best gaming deals during Steam's annual winter sale, including featured titles and hidden gems.",
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      date: "2025-01-05",
      category: "Deals"
    }
  ];

  return (
    <div className="min-h-screen py-8">
      <SEOHead
        title="Gaming News - DomenDomen"
        description="Stay updated with the latest gaming news, Steam updates, industry insights, and game releases."
        keywords="gaming news, steam updates, game releases, gaming industry"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Gaming News</h1>
          <p className="text-xl text-gray-300">Stay updated with the latest in gaming and Steam releases</p>
        </div>

        <div className="space-y-8">
          {newsArticles.map((article) => (
            <article key={article.id} className="bg-gaming-surface border border-gaming-border rounded-xl overflow-hidden hover:border-steam-blue transition duration-300">
              <div className="md:flex">
                <div className="md:w-1/3">
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-48 md:h-full object-cover"
                  />
                </div>
                <div className="md:w-2/3 p-6">
                  <div className="flex items-center mb-3">
                    <span className="bg-steam-blue text-black text-xs px-2 py-1 rounded font-semibold mr-3">
                      {article.category}
                    </span>
                    <time className="text-gray-400 text-sm">{article.date}</time>
                  </div>
                  <h2 className="text-2xl font-bold mb-3 hover:text-steam-blue transition duration-300">
                    {article.title}
                  </h2>
                  <p className="text-gray-300 mb-4">{article.excerpt}</p>
                  <button className="text-steam-blue hover:underline font-medium">
                    Read More <i className="fas fa-arrow-right ml-1"></i>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
