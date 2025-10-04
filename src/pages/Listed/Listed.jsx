import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { getStorageBook } from "../../Utilities/utilities";
import Book from "../Book/Book";
const Listed = () => {
  const [readlist, setReadList] = useState([]);
  const [sort, setSort] = useState("");
  const data = useLoaderData();
  console.log(data);
  useEffect(() => {
    const getBookData = getStorageBook();
    const convertedBookData = getBookData.map((id) => parseInt(id));
    const myReadList = data.filter((book) =>
      convertedBookData.includes(book.bookId)
    );

    setReadList(myReadList);
  }, []);

  const hanldeSort = (type) => {
    setSort(type);
    if (type === "pages") {
      const sortedByPages = [...readlist].sort(
        (a, b) => a.totalPages - b.totalPages
      );
      setReadList(sortedByPages);
    }
    if (type === "rating") {
      const sortedByRating = [...readlist].sort((a, b) => b.rating - a.rating);
      setReadList(sortedByRating);
    }
  };

  return (
    <div>
      <div className="bg-[rgba(19,19,19,0.05)] rounded-2xl my-9">
        <h1 className="text-center text-3xl font-bold py-4">Books</h1>
      </div>
      <div className="flex items-center justify-center">
        <details className="dropdown text-center">
          <summary className="btn m-1 text-center">
            Sort By:{sort ? sort : ""}
          </summary>
          <ul className="menu dropdown-content bg-base-100 rounded-box z-[1] w-52 p-2 shadow-sm">
            <li>
              <a onClick={() => hanldeSort("pages")}>pages</a>
            </li>
            <li>
              <a onClick={() => hanldeSort("rating")}>rating</a>
            </li>
          </ul>
        </details>
      </div>
      {/* this is for react tabs */}
      <Tabs>
        <TabList>
          <Tab>Read Books</Tab>
          <Tab>Wishlist Books</Tab>
        </TabList>

        <TabPanel>
          <h2>I have reading: {readlist.length}</h2>
          {readlist.map((read, index) => (
            <Book key={index} book={read}></Book>
          ))}
        </TabPanel>
        <TabPanel>
          <h2>Any content 2</h2>
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default Listed;
