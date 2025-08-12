import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

// Layout Components
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { AgeVerificationModal } from "@/components/modals/age-verification";
import { CookieConsentBanner } from "@/components/modals/cookie-consent";

// Pages
import HomePage from "@/pages/home";
import GamesPage from "@/pages/games";
import GameDetailPage from "@/pages/game-detail";
import ReviewsPage from "@/pages/reviews";
import NewsPage from "@/pages/news";
import GuidesPage from "@/pages/guides";
import AboutPage from "@/pages/about";
import ContactPage from "@/pages/contact";
import PrivacyPolicyPage from "@/pages/privacy-policy";
import TermsOfUsePage from "@/pages/terms-of-use";
import GdprPage from "@/pages/gdpr";
import ResponsibleGamingPage from "@/pages/responsible-gaming";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/games" component={GamesPage} />
      <Route path="/games/:id" component={GameDetailPage} />
      <Route path="/reviews" component={ReviewsPage} />
      <Route path="/news" component={NewsPage} />
      <Route path="/guides" component={GuidesPage} />
      <Route path="/about" component={AboutPage} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/privacy-policy" component={PrivacyPolicyPage} />
      <Route path="/terms-of-use" component={TermsOfUsePage} />
      <Route path="/gdpr" component={GdprPage} />
      <Route path="/responsible-gaming" component={ResponsibleGamingPage} />
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-gaming-dark text-white">
          {/* Age Verification Modal */}
          <AgeVerificationModal />
          
          {/* Cookie Consent Banner */}
          <CookieConsentBanner />
          
          {/* Header */}
          <Header />
          
          {/* Main Content */}
          <main>
            <Router />
          </main>
          
          {/* Footer */}
          <Footer />
          
          {/* Toast Notifications */}
          <Toaster />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
