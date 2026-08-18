import React from "react";
import { fetchWithCache } from "@react-mf/api";
import { Button } from "@react-mf/styleguide";
import FilmDetail from "./film-detail.component.js";

export default class FilmsPage extends React.Component {
  state = {
    loadingPage: true,
    films: [],
    nextPage: false,
    pageNum: 1,
    selectedFilm: null,
  };

  componentDidMount() {
    this.loadPage(1);
  }

  componentWillUnmount() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  loadPage(pageNum) {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
    this.setState({ loadingPage: true });
    this.subscription = fetchWithCache(`films?page=${pageNum}`).subscribe(
      ({ results, next }) =>
        this.setState((prev) => ({
          loadingPage: false,
          films: pageNum === 1 ? results : prev.films.concat(results),
          nextPage: next,
          pageNum,
        })),
      () => this.setState({ loadingPage: false })
    );
  }

  render() {
    const { loadingPage, films, nextPage, pageNum, selectedFilm } = this.state;
    return (
      <div className="mt-16 ml-16 flex">
        <div style={{ minWidth: "18rem" }}>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {films.map((film) => (
              <li key={film.id} style={{ marginBottom: "0.5rem" }}>
                <a
                  href={`#${film.id}`}
                  onClick={(evt) => {
                    evt.preventDefault();
                    this.setState({ selectedFilm: film });
                  }}
                >
                  Episode {film.episode_id}: {film.title}
                </a>
              </li>
            ))}
          </ul>
          {nextPage && (
            <Button
              loading={loadingPage}
              onClick={() => this.loadPage(pageNum + 1)}
            >
              Load more
            </Button>
          )}
        </div>
        {selectedFilm && <FilmDetail film={selectedFilm} />}
      </div>
    );
  }
}
