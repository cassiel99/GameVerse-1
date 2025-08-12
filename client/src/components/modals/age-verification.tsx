import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';

export function AgeVerificationModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const ageVerified = localStorage.getItem('ageVerified');
    if (!ageVerified) {
      setIsOpen(true);
    }
  }, []);

  const handleYes = () => {
    localStorage.setItem('ageVerified', 'true');
    setIsOpen(false);
  };

  const handleNo = () => {
    window.location.href = 'https://www.google.com';
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center p-4">
      <div className="bg-gaming-surface border border-gaming-border rounded-xl max-w-md w-full p-8 text-center shadow-2xl">
        <div className="mb-6">
          <i className="fas fa-exclamation-triangle text-yellow-500 text-4xl mb-4"></i>
          <h2 className="text-2xl font-bold mb-2">Age Verification Required</h2>
          <p className="text-gray-300">Are you 18 years of age or older?</p>
          <p className="text-sm text-gray-400 mt-2">
            This website contains gaming content that may not be suitable for minors.
          </p>
        </div>
        <div className="flex gap-4">
          <Button 
            onClick={handleYes}
            className="flex-1 bg-steam-blue hover:bg-blue-600 text-white font-semibold border-0"
          >
            Yes, I am 18+
          </Button>
          <Button 
            onClick={handleNo}
            variant="secondary"
            className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-semibold border-0"
          >
            No
          </Button>
        </div>
      </div>
    </div>
  );
}
