import React, { useEffect, useState } from "react";
import Pagination from "./Pagination";

const Posts = () => {
  const [data, setdata] = useState(null);
  const [pageNo, setpageNo] = useState(1);

  useEffect(() => {
    const getData = async () => {
      const baseurl = `https://picsum.photos/v2/list?page=${pageNo}&limit=3`;
      try {
        const response = await fetch(baseurl);
        const data = await response.json();
        setdata(data);
      } catch (error) {}
    };

    getData();
  }, [pageNo]);

  return (
    <div className="h-screen mx-auto flex items-center justify-center flex-col">
      <div className="grid grid-cols-3">
        {data?.map((data) => (
          <div className="m-2" key={data.id}>
            <img
              className="h-52 w-52 rounded-lg"
              src={`https://picsum.photos/id/${data.id}/200`}
              alt=""
              loading="lazy"
            />
          </div>
        ))}
      </div>
      <Pagination pageNo={pageNo} setpageNo={setpageNo} />
    </div>
  );
};

export default Posts;
