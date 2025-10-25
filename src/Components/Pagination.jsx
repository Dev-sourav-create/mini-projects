import React from "react";

const Pagination = ({ pageNo, setpageNo }) => {
  const nextthree = Array.from({ length: 4 }, (_, id) => pageNo + id + 1);
  const prevthree = Array.from({ length: 3 }, (_, id) => pageNo - id)
    .filter((value) => value > 0)
    .reverse();
  const pagearray = [...prevthree, ...nextthree];
  console.log(pageNo);

  const handleNext = () => {
    setpageNo(pageNo + 1);
  };
  const handlePrev = () => {
    if (pageNo == 1) return;
    if (pageNo > 1) setpageNo(pageNo - 1);
  };
  return (
    <div className="p-5">
      <button
        onClick={() => handlePrev()}
        disabled={pageNo == 1}
        className={`px-4 py-1 mx-2 rounded-lg border border-gray-300 ${
          pageNo == 1 && "border-gray-50 text-gray-300"
        }`}
      >
        prev
      </button>
      {pagearray.map((value, idx) => {
        return (
          <button
            key={idx}
            onClick={() => setpageNo(value)}
            className={`${
              pageNo == value ? "bg-black text-white" : "bg-white text-black"
            } px-4 py-1 mx-2 rounded-lg border border-gray-300`}
          >
            {value}
          </button>
        );
      })}

      <button
        onClick={() => handleNext()}
        className="px-4 py-1 mx-2 rounded-lg border border-gray-300"
      >
        next
      </button>
    </div>
  );
};

export default Pagination;
