import React from "react";
import { BrowserRouter, Route } from "react-router-dom";
import FilmsPage from "./films-page/films-page.component.js";

export default function Root(props) {
  return (
    <BrowserRouter>
      <Route path="/films" component={FilmsPage} />
    </BrowserRouter>
  );
}
