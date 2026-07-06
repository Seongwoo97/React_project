import BoardIndex from "./pages/BoardIndex";
import BoardEdit from "./pages/BoardEdit";
import BoardView from "./pages/BoardView";
import BoardWrite from "./pages/BoardWrite";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

import mockPosts from "./data/mockPosts";

function Home() {
  const [posts, setPosts] = useState(() => {
    const savedPosts = localStorage.getItem("posts");

    if (savedPosts) {
      return JSON.parse(savedPosts);
    }

    return mockPosts;
  });

  useEffect(() => {
    localStorage.setItem("posts", JSON.stringify(posts));
  }, [posts]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<BoardIndex posts={posts} />} />

        <Route
          path="/view/:no"
          element={<BoardView posts={posts} setPosts={setPosts} />}
        />

        <Route
          path="/write"
          element={<BoardWrite posts={posts} setPosts={setPosts} />}
        />

        <Route
          path="/edit/:no"
          element={<BoardEdit posts={posts} setPosts={setPosts} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default Home;