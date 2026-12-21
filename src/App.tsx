import { BrowserRouter, Route, Routes } from "react-router";
import { MainLayout } from "./layouts/main-layout/ui/MainLayout";
import { CollectionsPage } from "./pages/collections/ui/CollectionsPage";
import { HomePage } from "./pages/home/ui/HomePage";
import { HowItWorksPage } from "./pages/how-it-works/ui/HowItWorksPage";
import { ProductPage } from "./pages/product/ui/ProductPage";
import { TestimonialPage } from "./pages/testimonial/ui/TestimonialPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/product" element={<ProductPage />} />
          <Route path="/howItWorks" element={<HowItWorksPage />} />
          <Route path="/collections" element={<CollectionsPage />} />
          <Route path="/testimonial" element={<TestimonialPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
