import { createBrowserRouter } from "react-router";
import Error from "../Error/Error";
import Root from "../Root/Root";
import Home from "../Home/Home";
import BookDetails from "../BookDetails/BookDetails";
import Listed from "../Listed/Listed";
import ReadPages from "../ReadPages/ReadPages";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <Error></Error>,
    children: [
      {
        index: true,
        path: "/",
        Component: Home,
        loader: () => fetch("/Data/booksData.json"),
      },
      {
        path: "/bookdetails/:id",
        loader: () => fetch("/Data/booksData.json"),
        Component: BookDetails,
      },
      {
        path: "listed",
        loader: () => fetch("/Data/booksData.json"),
        Component: Listed,
      },
      {
        path: "readPages",
        loader: () => fetch("/Data/booksData.json"),
        Component: ReadPages,
      },
    ],
  },
]);
