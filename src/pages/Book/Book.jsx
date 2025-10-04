import React from "react";
import "./Book.css";
import { CiStar } from "react-icons/ci";
import { Link } from "react-router";

const Book = ({ book }) => {
  const {
    bookId,
    author,
    image,
    tags,
    bookName,
    yearOfPublishing,
    rating,
    category,
  } = book;
  return (
    <Link to={`/bookdetails/${bookId}`}>
      <div className="card bg-base-100 h-full flex flex-col justify-between p-6 shadow-sm mx-auto ">
        <figure className="bg-[#F3F3F3] rounded-2xl">
          <img className="w-32 h-42 mt-6 mb-6 " src={image} alt="books" />
        </figure>
        <div className="flex gap-3 text-[#23BE0A] my-4  ">
          {tags.map((tag, index) => (
            <p
              key={index}
              className="bg-[rgba(35,190,10,0.05)] py-2 px-4 rounded-3xl"
            >
              {tag}
            </p>
          ))}
        </div>
        <div className="">
          <h2 className="card-title font-bold mb-2">
            {bookName}
            <div className="badge badge-secondary">{yearOfPublishing}</div>
          </h2>
          <p>
            A card component has a figure, a body part, and inside body there
            are title and actions parts
          </p>
          <p className="family font-medium my-4 ">By: {author}</p>
          <div className="border-t-1 border-dotted border-[rgba(19,19,19,0.15)]]"></div>
          <div className="card-actions justify-between mt-4">
            <div className="">{category}</div>
            <div className="flex items-center gap-2">
              {rating} <CiStar />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Book;
