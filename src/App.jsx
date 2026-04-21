import { Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home";
import { ListingPage } from "./pages/ListingPage";
import { ServicePage } from "./pages/ServicePage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      {/* Dynamic category route */}
      <Route path="/:slug" element={<ListingPage />} />

      {/* Service page */}
      <Route path="/service/:id" element={<ServicePage />} />
    </Routes>
  );
}

export default App;
