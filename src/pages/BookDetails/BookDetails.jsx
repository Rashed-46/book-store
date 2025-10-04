import React from "react";
import { useLoaderData, useNavigate, useParams } from "react-router";
import { setDataToDb } from "../../Utilities/utilities";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const MySwal = withReactContent(Swal);

const BookDetails = () => {
  const books = useLoaderData();
  const { id } = useParams();
  const navigate = useNavigate();

  const convertedId = parseInt(id);
  const singleBook = books.find((book) => book.bookId === convertedId);

  const {
    bookId,
    author,
    bookName,
    category,
    image,
    rating,
    review,
    tags,
    totalPages,
    publisher,
    yearOfPublishing,
  } = singleBook;

  const handleReadBook = (id) => {
    const isAdded = setDataToDb(id);

    if (isAdded) {
      Swal.fire({
        title: "Added Successfully!",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
    } else {
      Swal.fire({
        title: "Already Exists!",
        icon: "info",
        timer: 1200,
        showConfirmButton: false,
      });
    }
  };

  return (
    <div className="my-4 md:my-6 rounded-lg">
      <div className="flex flex-col md:flex-row justify-between gap-12">
        <div className="w-fit md:min-w-2/5 h-auto flex justify-center md:justify-start items-center rounded-lg bg-[rgba(19,19,19,0.05)] mx-auto md:mx-0">
          <img
            src={image}
            className="w-[460px] h-[520px] md:h-full p-10 md:p-14 rounded-[16px] object-cover shadow-2xl"
          />
        </div>

        <div className="w-fit mx-5 md:mx-0 md:w-3/5 pl-2 flex flex-col justify-between">
          <h1 className="text-3xl font-bold my-3">{bookName}</h1>
          <p>By: {author}</p>

          <div className="border-t border-[rgba(19,19,19,0.15)] my-4"></div>
          <p>{category}</p>

          <div className="border-t border-[rgba(19,19,19,0.15)] my-4"></div>
          <p>
            <span className="text-[#131313] font-bold">Review:</span> {review}
          </p>

          <div className="flex gap-3 items-center text-[#23BE0A] my-4">
            <p className="text-[#131313] font-bold">Tag:</p>
            {tags.map((tag, index) => (
              <p
                key={index}
                className="bg-[rgba(35,190,10,0.05)] py-2 px-4 rounded-3xl"
              >
                #{tag}
              </p>
            ))}
          </div>

          <div className="grid grid-cols-[250px_1fr] gap-y-2">
            <p>Number of Pages:</p>
            <p>{totalPages}</p>

            <p>Publisher:</p>
            <p>{publisher}</p>

            <p>Year of Publishing:</p>
            <p>{yearOfPublishing}</p>

            <p>Rating:</p>
            <p>{rating}</p>
          </div>

          <div className="border-t border-[rgba(19,19,19,0.15)] my-6"></div>

          <div>
            <button
              onClick={() => handleReadBook(bookId)}
              className="btn btn-neutral btn-outline"
            >
              Mark As Read
            </button>
            <button className="btn btn-neutral btn-outline ml-5">
              Wishlist
            </button>
            <button
              onClick={() => navigate(-1)}
              className="btn btn-neutral btn-outline ml-5"
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
