import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import { MainLayout } from "./layouts/main-layout/ui/MainLayout";
import { CollectionsPage } from "./pages/collections/ui/CollectionsPage";
import { HomePage } from "./pages/home/ui/HomePage";
import { HowItWorksPage } from "./pages/how-it-works/ui/HowItWorksPage";
import{ NotFoundPage} from "./pages/not-found/ui/NotFoundPage";
import { ProductPage } from "./pages/product/ui/ProductPage";
import { TestimonialPage } from "./pages/testimonial/ui/TestimonialPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/product" element={<ProductPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/howItWorks" element={<Navigate to="/how-it-works" replace />} />
          <Route path="/collections" element={<CollectionsPage />} />
          <Route path="/testimonial" element={<TestimonialPage />} />

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
