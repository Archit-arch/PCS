import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

import Dewatering from "./components/DewateringPage";
import Sewage from "./components/Sewage";
import Slurry from "./components/Slurry";
import Centrifugal from "./components/Centrifugal";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>

          {/* Home */}
          <Route path="/" element={<Index />} />

          {/* Service Pages */}
          <Route path="/dewatering" element={<Dewatering />} />
          <Route path="/sewage" element={<Sewage />} />
          <Route path="/slurry" element={<Slurry />} />
          <Route path="/centrifugal" element={<Centrifugal />} />

          {/* Catch-all MUST be last */}
          <Route path="*" element={<NotFound />} />

        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
