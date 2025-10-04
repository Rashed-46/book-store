import React from "react";
import Book from "../Book/Book";

const Books = ({ booksData }) => {
  return (
    <div>
      <h1 className=" my-10 m text-center  text-5xl font-bold ">Books</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6 items-stretch">
        {booksData.map((book) => (
          <Book book={book} key={book.bookId}></Book>
        ))}
      </div>
    </div>
  );
};

export default Books;
