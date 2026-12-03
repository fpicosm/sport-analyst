import { computed } from "vue";
import { FavItem, FavType, useFavsStore } from "../store";

export function useFavorites<T extends FavItem>(type: FavType) {
  const store = useFavsStore();

  const favorites = computed<T[]>(() => store.filterByType(type) as T[]);

  const isFavorite = computed<(item: T) => boolean>(
    () => item => favorites.value.some(fav => fav.id === item.id),
  );

  return {
    favorites,
    isFavorite,
    addFavorite: store.addFavorite(type),
    deleteFavorite: store.deleteFavorite(type),
    toggleFavorite: store.toggleFavorite(type),
  };
}
