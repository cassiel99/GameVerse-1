import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';

export function CookieConsentBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const ageVerified = localStorage.getItem('ageVerified');
    const cookieChoice = localStorage.getItem('cookieChoice');
    
    // Show cookie banner only after age verification and if no choice made
    if (ageVerified && !cookieChoice) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookieChoice', 'accepted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('cookieChoice', 'declined');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gaming-surface border-t border-gaming-border p-4 z-40 shadow-lg">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
        <div className="flex-1 min-w-0">
          <p className="text-sm text-gray-300">
            We use cookies to enhance your browsing experience and analyze site traffic. By continuing to use this site, you agree to our{' '}
            <Link href="/privacy-policy" className="text-steam-blue hover:underline">
              Privacy Policy
            </Link>{' '}
            and Cookie Policy.
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            onClick={handleAccept}
            className="bg-steam-blue hover:bg-blue-600 text-white px-4 py-2 text-sm font-medium border-0"
          >
            Accept All
          </Button>
          <Button
            onClick={handleDecline}
            variant="secondary"
            className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 text-sm font-medium border-0"
          >
            Decline
          </Button>
        </div>
      </div>
    </div>
  );
}
