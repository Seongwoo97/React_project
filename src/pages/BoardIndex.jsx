import { useState } from "react";
import { Link } from "react-router-dom";

import BoardLayout from "../components/layout/BoardLayout";
import TopBar from "../components/layout/TopBar";
import TrendGuide from "../components/trend/TrendGuide";
import BoardTable from "../components/board/BoardTable";
import SummaryCards from "../components/board/SummaryCards";

function BoardIndex({ posts }) {
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("전체");
  const [sortType, setSortType] = useState("latest");

  let filteredPosts = [...posts];

  if (category !== "전체") {
    filteredPosts = filteredPosts.filter((post) => post.category === category);
  }

  if (keyword.trim() !== "") {
    const searchText = keyword.trim().toLowerCase();

    filteredPosts = filteredPosts.filter((post) => {
      return (
        post.title.toLowerCase().includes(searchText) ||
        post.content.toLowerCase().includes(searchText) ||
        post.writer.toLowerCase().includes(searchText)
      );
    });
  }

  if (sortType === "latest") {
    filteredPosts.sort((a, b) => b.no - a.no);
  }

  if (sortType === "views") {
    filteredPosts.sort((a, b) => b.views - a.views);
  }

  if (sortType === "likes") {
    filteredPosts.sort((a, b) => b.likes - a.likes);
  }

  return (
    <BoardLayout
      topBar={
        <TopBar
          keyword={keyword}
          setKeyword={setKeyword}
          category={category}
          setCategory={setCategory}
          sortType={sortType}
          setSortType={setSortType}
        />
      }
      right={<TrendGuide posts={posts} mode="index" />}
    >
      <SummaryCards posts={posts} />
      
      <section className="page_card">
        <div className="section_header">
          <div>
            <h2>최근 게시글</h2>
            <p>
              총 {filteredPosts.length}개의 게시글이 검색되었습니다.
            </p>
          </div>

          <Link to="/write" className="primary_btn">
            + 글쓰기
          </Link>
        </div>

        <BoardTable posts={filteredPosts} />
      </section>
    </BoardLayout>
  );
}

export default BoardIndex;