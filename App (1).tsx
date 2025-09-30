import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { VideoGrid } from "./components/VideoGrid";
import { Footer } from "./components/Footer";
import {
  RouterProvider,
  useRouter,
} from "./components/RouterContext";
import { AuthProvider } from "./components/AuthContext";
import { VideoPlayerPage } from "./components/pages/VideoPlayerPage";
import { UploadPage } from "./components/pages/UploadPage";
import { SearchResultsPage } from "./components/pages/SearchResultsPage";
import { PricingPage } from "./components/pages/PricingPage";
import { ProfilePage } from "./components/pages/ProfilePage";

function HomePage() {
  return (
    <>
      <Hero />
      <VideoGrid />
    </>
  );
}

function FeaturesPage() {
  return (
    <div className="min-h-screen bg-background py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">
            Powerful features for creators
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to create, share, and monetize
            your videos
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: "4K Video Quality",
              description:
                "Crystal clear playback up to 4K resolution",
            },
            {
              title: "Custom Player",
              description:
                "Branded video player that matches your style",
            },
            {
              title: "Advanced Analytics",
              description:
                "Detailed insights into your video performance",
            },
            {
              title: "Live Streaming",
              description:
                "Broadcast live to your audience worldwide",
            },
            {
              title: "Video Collaboration",
              description:
                "Work together with team review tools",
            },
            {
              title: "Monetization",
              description:
                "Sell your content with built-in commerce tools",
            },
          ].map((feature, index) => (
            <div key={index} className="p-6 border rounded-lg">
              <h3 className="text-xl font-semibold mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function EnterprisePage() {
  return (
    <div className="min-h-screen bg-background py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">
            Enterprise Solutions
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Scalable video solutions for large organizations
          </p>
        </div>
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl font-bold mb-4">
                Built for scale
              </h2>
              <ul className="space-y-3">
                <li>✓ Unlimited storage and bandwidth</li>
                <li>✓ Advanced security and compliance</li>
                <li>✓ Single sign-on (SSO) integration</li>
                <li>✓ Dedicated customer success manager</li>
                <li>✓ Custom integrations and API access</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-950 dark:to-indigo-900 p-8 rounded-lg">
              <h3 className="text-xl font-semibold mb-4">
                Ready to get started?
              </h3>
              <p className="text-muted-foreground mb-6">
                Contact our enterprise team to discuss your
                specific needs.
              </p>
              <button className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors">
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AppContent() {
  const { currentPage, params } = useRouter();

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage />;
      case "watch":
        return <VideoPlayerPage videoId={params?.videoId} />;
      case "upload":
        return <UploadPage />;
      case "search":
        return <SearchResultsPage query={params?.query} />;
      case "pricing":
        return <PricingPage />;
      case "features":
        return <FeaturesPage />;
      case "enterprise":
        return <EnterprisePage />;
      case "profile":
        return <ProfilePage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>{renderPage()}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider>
        <AppContent />
      </RouterProvider>
    </AuthProvider>
  );
}