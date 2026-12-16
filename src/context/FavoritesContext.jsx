import { createContext, useContext, useState, useEffect } from "react";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    try {
      const savedFavorites = JSON.parse(localStorage.getItem("favorites"));

      // Remove invalid or null movie entries
      return Array.isArray(savedFavorites)
        ? savedFavorites.filter((movie) => movie && movie.id)
        : [];
    } catch (error) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  function isFavorite(id) {
    return favorites.some((movie) => movie && movie.id === id);
  }

  function toggleFavorite(movie) {
    if (!movie || !movie.id) return;

    setFavorites((currentFavorites) => {
      const alreadyFavorite = currentFavorites.some(
        (item) => item && item.id === movie.id,
      );

      if (alreadyFavorite) {
        return currentFavorites.filter((item) => item && item.id !== movie.id);
      }

      return [...currentFavorites, movie];
    });
  }

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        isFavorite,
        toggleFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}
