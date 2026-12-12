import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Movies from "./pages/Movies";
import MoviesQuiz from "./pages/MoviesQuiz";
import Favorites from "./pages/Favorites";
import About from "./pages/About";
import Page404 from "./pages/Page404";
import MovieDetails from "./pages/MovieDetails";
import Home from "./pages/Home";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/" element={<Movies />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/quiz" element={<MoviesQuiz />} />
          <Route path="/favourites" element={<Favorites />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<Page404 />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
