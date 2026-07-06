import { useState } from "react";
import { useNavigate } from "react-router-dom";

import BoardLayout from "../components/layout/BoardLayout";
import TrendGuide from "../components/trend/TrendGuide";
import PostForm from "../components/board/PostForm";

function BoardWrite({ posts, setPosts }) {
  const navigate = useNavigate();

  const [category, setCategory] = useState("자유");
  const [title, setTitle] = useState("");
  const [writer, setWriter] = useState("");
  const [password, setPassword] = useState("");
  const [content, setContent] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (title.trim() === "") {
      alert("제목을 입력해주세요.");
      return;
    }

    if (writer.trim() === "") {
      alert("작성자를 입력해주세요.");
      return;
    }

    if (password.trim() === "") {
      alert("비밀번호를 입력해주세요.");
      return;
    }

    if (content.trim() === "") {
      alert("내용을 입력해주세요.");
      return;
    }

    const newPost = {
      no: posts.length > 0 ? Math.max(...posts.map((post) => post.no)) + 1 : 1,
      title,
      content,
      writer,
      password,
      category,
      views: 0,
      likes: 0,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setPosts([newPost, ...posts]);
    navigate("/");
  }

  return (
    <BoardLayout right={<TrendGuide posts={posts} mode="write" />}>
      <PostForm
        mode="write"
        category={category}
        setCategory={setCategory}
        title={title}
        setTitle={setTitle}
        writer={writer}
        setWriter={setWriter}
        password={password}
        setPassword={setPassword}
        content={content}
        setContent={setContent}
        onSubmit={handleSubmit}
        cancelPath="/"
      />
    </BoardLayout>
  );
}

export default BoardWrite;