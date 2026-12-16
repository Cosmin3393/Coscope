import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Movies from "./pages/Movies";
import MovieDetails from "./pages/MovieDetails";
import MoviesQuiz from "./pages/MoviesQuiz";
import Favorites from "./pages/Favorites";
import About from "./pages/About";
import Page404 from "./pages/Page404";
import Search from "./pages/Search";

function Layout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "movies", element: <Movies /> },
      { path: "movie/:id", element: <MovieDetails /> },
      { path: "search", element: <Search /> },
      { path: "quiz", element: <MoviesQuiz /> },
      { path: "favourites", element: <Favorites /> },
      { path: "about", element: <About /> },
      { path: "*", element: <Page404 /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
