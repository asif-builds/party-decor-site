import { Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home";
import { ListingPage } from "./pages/ListingPage";
import { ServicePage } from "./pages/ServicePage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      {/* Service page — must come before the wildcard /:slug */}
      <Route path="/service/:id" element={<ServicePage />} />

      {/* Dynamic category route */}
      <Route path="/:slug" element={<ListingPage />} />
    </Routes>
  );
}

export default App;
