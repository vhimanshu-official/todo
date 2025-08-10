import React from "react";

const Navbar = () => {
  return (
    <div className="flex py-4 flex-wrap justify-around">
      <h1 className="text-2xl font-extrabold tracking-widest font-serif">
        <span className="bg-gradient-to-r from-[#c012fd] via-[#fecaca] to-[#f0abfc] text-transparent bg-clip-text inline-block">
          Todo List
        </span>
      </h1>
    </div>
  );
};

export default Navbar;
