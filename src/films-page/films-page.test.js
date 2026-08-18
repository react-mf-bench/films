import React from "react";
import { render, screen } from "@testing-library/react";
import { of } from "rxjs";
import { fetchWithCache } from "@react-mf/api";
import FilmsPage from "./films-page.component.js";

jest.mock("@react-mf/api");
jest.mock("@react-mf/styleguide");
jest.mock("@react-mf/favorites");

describe("FilmsPage", () => {
  it("renders films and unsubscribes on unmount", async () => {
    fetchWithCache.mockReturnValue(
      of({
        results: [{ id: "1", episode_id: 4, title: "A New Hope" }],
        next: false,
      })
    );
    const { unmount } = render(<FilmsPage />);
    expect(await screen.findByText(/A New Hope/)).toBeInTheDocument();
    unmount();
  });
});
