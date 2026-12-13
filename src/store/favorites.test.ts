import { describe, it, expect, beforeEach } from "vitest";
import { useFavoritesStore } from "./favorites";

describe("Favoritos", () => {
  beforeEach(() => {
    useFavoritesStore.setState({ favorites: [] });
  });

  it("agrega una criptomoneda a favoritos", () => {
    useFavoritesStore.getState().toggleFavorite("bitcoin");

    expect(useFavoritesStore.getState().favorites)
      .toContain("bitcoin");
  });

  it("elimina una criptomoneda de favoritos", () => {
    useFavoritesStore.getState().toggleFavorite("bitcoin");
    useFavoritesStore.getState().toggleFavorite("bitcoin");

    expect(useFavoritesStore.getState().favorites)
      .not.toContain("bitcoin");
  });

  it("permite guardar varios favoritos", () => {
    useFavoritesStore.getState().toggleFavorite("bitcoin");
    useFavoritesStore.getState().toggleFavorite("ethereum");

    expect(useFavoritesStore.getState().favorites)
      .toEqual(["bitcoin", "ethereum"]);
  });
});