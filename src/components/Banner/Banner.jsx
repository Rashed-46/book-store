import React from "react";
import cover_pic from "../../assets/cover_pic.png";
const Banner = () => {
  return (
    <div className="hero bg-[rgba(19,19,19,0.05)] rounded">
      <div className="hero-content flex-col md:flex-row-reverse md:gap-20 pl-3">
        <img
          src={cover_pic}
          className="w-80 h-96 rounded-lg md:m-10 md:pl-10"
        />
        <div>
          <h1 className="text-4xl md:text-5xl font-bold ">
            Books to freshen up <br /> your bookshelf
          </h1>

          <button className="btn btn-primary mt-5 md:mt-10 bg-[#23BE0A]">
            View The List
          </button>
        </div>
      </div>
    </div>
  );
};

export default Banner;
