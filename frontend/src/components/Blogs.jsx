import React, { useEffect, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import API from "../api/api";

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    API.get("/blogs")
      .then(res => setBlogs(res.data))
      .catch(err => console.error(err));
  }, []);

  const columns = [
    { field: "title", headerName: "Title", flex: 1 },
    { field: "author", headerName: "Author", flex: 1 },
    { field: "content", headerName: "Content", flex: 2 },
    { field: "createdAt", headerName: "Date", flex: 1 }
  ];

  return (
    <div style={{ height: 400, width: "100%" }}>
      <DataGrid
        rows={blogs.map(blog => ({ id: blog._id, ...blog }))}
        columns={columns}
        pageSize={5}
      />
    </div>
  );
};

export default Blogs;
