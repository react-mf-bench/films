import React from "react";
import { toggleFavorite } from "@react-mf/favorites";
import { Button } from "@react-mf/styleguide";

export default function FilmDetail({ film }) {
  return (
    <div style={{ marginLeft: "2rem", maxWidth: "40rem" }}>
      <h2>{film.title}</h2>
      <p>
        Directed by {film.director}. Released {film.release_date}.
      </p>
      <p style={{ fontStyle: "italic" }}>{film.opening_crawl}</p>
      <Button
        onClick={() =>
          toggleFavorite({ type: "film", id: film.id, name: film.title })
        }
      >
        Toggle favorite
      </Button>
    </div>
  );
}
