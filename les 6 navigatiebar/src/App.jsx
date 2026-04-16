import Navbar from "./pagina's/navbar/navbar.jsx";
import { Routes, Route } from "react-router-dom";

import Home from "./pagina's/home.jsx";
import { About } from "./pagina's/AboutMe.jsx";
import { Games } from "./pagina's/games.jsx";
import { Contact } from "./pagina's/contact.jsx";
import NotFound from "./pagina's/notfound.jsx";

export default function App() {
  return (
    <main>
      <Navbar />

      <Routes>
        <Route index element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/games" element={<Games />} />
        <Route path="/contact" element={<Contact />} />

      
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
  );
}