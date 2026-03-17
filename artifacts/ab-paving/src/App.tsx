import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import SchemaMarkup from "@/components/SchemaMarkup";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import CookieBanner from "@/components/CookieBanner";
import WhatsAppButton from "@/components/WhatsAppButton";

import Index from "./pages/Index";
import About from "./pages/About";
import BlockPavingDriveways from "./pages/BlockPavingDriveways";
import PatiosSlabbing from "./pages/PatiosSlabbing";
import Landscaping from "./pages/LandscapingPage";
import GardenTransformations from "./pages/GardenTransformations";
import ResinDriveways from "./pages/ResinDriveways";
import GravelDriveways from "./pages/GravelDriveways";
import Gallery from "./pages/Gallery";
import Reviews from "./pages/Reviews";
import Contact from "./pages/Contact";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Terms from "./pages/Terms";
import NotFound from "./pages/NotFound";

// SEO pages
import GravelDrivewayCost from "./pages/seo/GravelDrivewayCost";
import CheapDriveways from "./pages/seo/CheapDriveways";
import DrivewayInstallers from "./pages/seo/DrivewayInstallers";
import DrivewayRepairs from "./pages/seo/DrivewayRepairs";
import GravelVsBlockPaving from "./pages/seo/GravelVsBlockPaving";

// Original location pages
import Giffnock from "./pages/locations/Giffnock";
import NewtonMearns from "./pages/locations/NewtonMearns";
import Clarkston from "./pages/locations/Clarkston";
import Thornliebank from "./pages/locations/Thornliebank";
import Barrhead from "./pages/locations/Barrhead";
import Bearsden from "./pages/locations/Bearsden";
import Milngavie from "./pages/locations/Milngavie";
import Shawlands from "./pages/locations/Shawlands";
import EastKilbride from "./pages/locations/EastKilbride";
import Rutherglen from "./pages/locations/Rutherglen";
import Bishopbriggs from "./pages/locations/Bishopbriggs";
import Cambuslang from "./pages/locations/Cambuslang";
import Motherwell from "./pages/locations/Motherwell";
import Hamilton from "./pages/locations/Hamilton";

// New micro-location pages
import Newlands from "./pages/locations/Newlands";
import Pollokshields from "./pages/locations/Pollokshields";
import Battlefield from "./pages/locations/Battlefield";
import Dennistoun from "./pages/locations/Dennistoun";
import MountFlorida from "./pages/locations/MountFlorida";
import Crookston from "./pages/locations/Crookston";
import Nitshill from "./pages/locations/Nitshill";
import Cardonald from "./pages/locations/Cardonald";
import Cathcart from "./pages/locations/Cathcart";
import KingsPark from "./pages/locations/KingsPark";

// Project pages
import BlockPavingNewtonMearns from "./pages/projects/BlockPavingNewtonMearns";
import PatioGiffnock from "./pages/projects/PatioGiffnock";
import GravelDrivewayEastKilbride from "./pages/projects/GravelDrivewayEastKilbride";
import BlockPavingGiffnock from "./pages/projects/BlockPavingGiffnock";
import GravelDrivewayNewtonMearns from "./pages/projects/GravelDrivewayNewtonMearns";

// Blog pages
import DrivewayCostGlasgow from "./pages/blog/DrivewayCostGlasgow";
import BlockPavingVsResin from "./pages/blog/BlockPavingVsResin";
import HowLongDoBlockPavingDriveways from "./pages/blog/HowLongDoBlockPavingDriveways";
import DrivewaySigns from "./pages/blog/DrivewaySigns";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <SchemaMarkup />
        <SiteHeader />
        <main>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/block-paving-driveways" element={<BlockPavingDriveways />} />
            <Route path="/patios-slabbing" element={<PatiosSlabbing />} />
            <Route path="/landscaping" element={<Landscaping />} />
            <Route path="/garden-transformations" element={<GardenTransformations />} />
            <Route path="/gravel-driveways-glasgow" element={<GravelDriveways />} />
            <Route path="/resin-driveways-glasgow" element={<ResinDriveways />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<Terms />} />

            {/* SEO pages */}
            <Route path="/gravel-driveways-cost-glasgow" element={<GravelDrivewayCost />} />
            <Route path="/cheap-driveways-glasgow" element={<CheapDriveways />} />
            <Route path="/driveway-installers-glasgow" element={<DrivewayInstallers />} />
            <Route path="/driveway-repairs-glasgow" element={<DrivewayRepairs />} />
            <Route path="/gravel-vs-block-paving-glasgow" element={<GravelVsBlockPaving />} />

            {/* Original location pages */}
            <Route path="/driveways-giffnock" element={<Giffnock />} />
            <Route path="/driveways-newton-mearns" element={<NewtonMearns />} />
            <Route path="/driveways-clarkston" element={<Clarkston />} />
            <Route path="/driveways-thornliebank" element={<Thornliebank />} />
            <Route path="/driveways-barrhead" element={<Barrhead />} />
            <Route path="/driveways-bearsden" element={<Bearsden />} />
            <Route path="/driveways-milngavie" element={<Milngavie />} />
            <Route path="/driveways-shawlands" element={<Shawlands />} />
            <Route path="/driveways-east-kilbride" element={<EastKilbride />} />
            <Route path="/driveways-rutherglen" element={<Rutherglen />} />
            <Route path="/driveways-bishopbriggs" element={<Bishopbriggs />} />
            <Route path="/driveways-cambuslang" element={<Cambuslang />} />
            <Route path="/driveways-motherwell" element={<Motherwell />} />
            <Route path="/driveways-hamilton" element={<Hamilton />} />

            {/* New micro-location pages */}
            <Route path="/driveways-newlands" element={<Newlands />} />
            <Route path="/driveways-pollokshields" element={<Pollokshields />} />
            <Route path="/driveways-battlefield" element={<Battlefield />} />
            <Route path="/driveways-dennistoun" element={<Dennistoun />} />
            <Route path="/driveways-mount-florida" element={<MountFlorida />} />
            <Route path="/driveways-crookston" element={<Crookston />} />
            <Route path="/driveways-nitshill" element={<Nitshill />} />
            <Route path="/driveways-cardonald" element={<Cardonald />} />
            <Route path="/driveways-cathcart" element={<Cathcart />} />
            <Route path="/driveways-kings-park" element={<KingsPark />} />

            {/* Project pages */}
            <Route path="/projects/block-paving-newton-mearns" element={<BlockPavingNewtonMearns />} />
            <Route path="/projects/patio-giffnock" element={<PatioGiffnock />} />
            <Route path="/projects/gravel-driveway-east-kilbride" element={<GravelDrivewayEastKilbride />} />
            <Route path="/projects/block-paving-giffnock" element={<BlockPavingGiffnock />} />
            <Route path="/projects/gravel-driveway-newton-mearns" element={<GravelDrivewayNewtonMearns />} />

            {/* Blog / guides */}
            <Route path="/driveway-cost-glasgow" element={<DrivewayCostGlasgow />} />
            <Route path="/block-paving-vs-resin-driveways" element={<BlockPavingVsResin />} />
            <Route path="/how-long-do-block-paving-driveways-last" element={<HowLongDoBlockPavingDriveways />} />
            <Route path="/5-signs-driveway-needs-replacing" element={<DrivewaySigns />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <SiteFooter />
        <CookieBanner />
        <WhatsAppButton />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
