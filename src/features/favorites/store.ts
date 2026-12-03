import { defineStore } from "pinia";
import { computed, ref } from "vue";

export type FavItem = { id: number };
export type FavType = "tournament";

function getKey(type: FavType, { id }: FavItem) {
  return `${type}:${id}`;
}

export const useFavsStore = defineStore(
  "favorites",
  () => {
    const favorites = ref<Set<string>>(new Set());

    function addFavorite(type: FavType) {
      return (item: FavItem) => favorites.value.add(getKey(type, item));
    }

    function deleteFavorite(type: FavType) {
      return (item: FavItem) => favorites.value.delete(getKey(type, item));
    }

    function toggleFavorite(type: FavType) {
      return (item: FavItem) =>
        favorites.value.has(getKey(type, item))
          ? deleteFavorite(type)(item)
          : addFavorite(type)(item);
    }

    const filterByType = computed<(type: FavType) => FavItem[]>(() => {
      return type =>
        [...favorites.value]
          .filter(key => key.startsWith(`${type}:`))
          .map(key => key.split(":").at(-1))
          .map(id => Number(id))
          .map(id => ({ id }) as FavItem);
    });

    return {
      favorites,

      filterByType,

      addFavorite,
      deleteFavorite,
      toggleFavorite,
    };
  },
  {
    persist: {
      serializer: {
        serialize: data => JSON.stringify([...data.favorites]),
        deserialize: value => ({ favorites: new Set(JSON.parse(value)) }),
      },
    },
  },
);
