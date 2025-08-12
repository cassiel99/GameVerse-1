import { Link } from 'wouter';
import responsibleGamingImage from '@assets/ChatGPT Image 11 авг. 2025 г., 14_43_41_1754905444842.png';

export function Footer() {
  const handleLinkClick = () => {
    // Scroll to top when footer links are clicked
    setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100);
  };
  return (
    <footer className="bg-gaming-dark border-t border-gaming-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Responsible Gaming Notice */}
        <div className="bg-yellow-900 border border-yellow-700 rounded-lg p-6 mb-8">
          <div className="flex items-center mb-4">
            <i className="fas fa-exclamation-triangle text-yellow-500 text-2xl mr-3"></i>
            <h3 className="text-xl font-bold text-yellow-100">Important Notice - 18+ Only</h3>
          </div>
          <p className="text-yellow-100 mb-4">
            This website is intended for users aged 18 years and older. We promote responsible gaming and provide resources for those who may need support.
          </p>

          {/* Responsible Gaming Notice */}
          <div className="flex justify-center">
            <img 
              src={responsibleGamingImage} 
              alt="Responsible Gaming - Gambling can be addictive. Please play responsibly. BeGambleAware.org | 18+" 
              className="max-w-full h-auto rounded-lg shadow-lg" 
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <i className="fas fa-gamepad text-steam-blue text-2xl"></i>
              <span className="text-xl font-bold">DomenDomen</span>
            </div>
            <p className="text-gray-300 mb-4">
              Your premier destination for Steam game reviews and analysis. Discover your next gaming adventure with us.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-steam-blue transition duration-300">
                <i className="fab fa-twitter text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-steam-blue transition duration-300">
                <i className="fab fa-discord text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-steam-blue transition duration-300">
                <i className="fab fa-youtube text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-steam-blue transition duration-300">
                <i className="fab fa-twitch text-xl"></i>
              </a>
            </div>
          </div>

          {/* Featured Games */}
          <div>
            <h3 className="font-semibold mb-4">Featured Games</h3>
            <ul className="space-y-2">
              <li><Link href="/games/war-thunder" className="text-gray-300 hover:text-steam-blue transition duration-300" onClick={handleLinkClick}>War Thunder</Link></li>
              <li><Link href="/games/the-messenger" className="text-gray-300 hover:text-steam-blue transition duration-300" onClick={handleLinkClick}>The Messenger</Link></li>
              <li><Link href="/games/supervive" className="text-gray-300 hover:text-steam-blue transition duration-300" onClick={handleLinkClick}>SUPERVIVE</Link></li>
              <li><Link href="/games/stronghold-crusader" className="text-gray-300 hover:text-steam-blue transition duration-300" onClick={handleLinkClick}>Stronghold Crusader</Link></li>
            </ul>
          </div>

          {/* Content */}
          <div>
            <h3 className="font-semibold mb-4">Content</h3>
            <ul className="space-y-2">
              <li><Link href="/reviews" className="text-gray-300 hover:text-steam-blue transition duration-300" onClick={handleLinkClick}>Game Reviews</Link></li>
              <li><Link href="/news" className="text-gray-300 hover:text-steam-blue transition duration-300" onClick={handleLinkClick}>Gaming News</Link></li>
              <li><Link href="/guides" className="text-gray-300 hover:text-steam-blue transition duration-300" onClick={handleLinkClick}>Game Guides</Link></li>
              <li><Link href="/about" className="text-gray-300 hover:text-steam-blue transition duration-300" onClick={handleLinkClick}>About Us</Link></li>
            </ul>
          </div>

          {/* Legal & Support */}
          <div>
            <h3 className="font-semibold mb-4">Legal & Support</h3>
            <ul className="space-y-2">
              <li><Link href="/privacy-policy" className="text-gray-300 hover:text-steam-blue transition duration-300" onClick={handleLinkClick}>Privacy Policy</Link></li>
              <li><Link href="/terms-of-use" className="text-gray-300 hover:text-steam-blue transition duration-300" onClick={handleLinkClick}>Terms of Use</Link></li>
              <li><Link href="/gdpr" className="text-gray-300 hover:text-steam-blue transition duration-300" onClick={handleLinkClick}>GDPR Compliance</Link></li>
              <li><Link href="/responsible-gaming" className="text-gray-300 hover:text-steam-blue transition duration-300" onClick={handleLinkClick}>Responsible Gaming</Link></li>
              <li><Link href="/contact" className="text-gray-300 hover:text-steam-blue transition duration-300" onClick={handleLinkClick}>Contact Us</Link></li>
            </ul>
          </div>
        </div>

        {/* Contact Information */}
        <div className="border-t border-gaming-border pt-8 mt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="flex items-center">
              <i className="fas fa-envelope text-steam-blue mr-3"></i>
              <a href="mailto:contact@domendomen.com" className="text-gray-300 hover:text-steam-blue transition duration-300">
                contact@domendomen.com
              </a>
            </div>
            <div className="flex items-center">
              <i className="fas fa-phone text-steam-blue mr-3"></i>
              <a href="tel:+1234567890" className="text-gray-300 hover:text-steam-blue transition duration-300">
                +1 (234) 567-890
              </a>
            </div>
            <div className="flex items-center">
              <i className="fas fa-map-marker-alt text-steam-blue mr-3"></i>
              <span className="text-gray-300">Gaming District, Tech City</span>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gaming-border pt-6 mt-6 text-center">
          <p className="text-gray-400 text-sm">
            © 2025 DomenDomen. All rights reserved. This website is for users 18+ only.
            <br />
            We are committed to responsible gaming. If you need help, please visit{' '}
            <a href="https://www.gamcare.org.uk" target="_blank" rel="noopener noreferrer" className="text-steam-blue hover:underline">
              GamCare
            </a>{' '}
            or{' '}
            <a href="https://www.gambleaware.org" target="_blank" rel="noopener noreferrer" className="text-steam-blue hover:underline">
              GambleAware
            </a>.
          </p>
        </div>
      </div>
    </footer>
  );
}
