import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";

import BoardLayout from "../components/layout/BoardLayout";
import TrendGuide from "../components/trend/TrendGuide";
import PostForm from "../components/board/PostForm";

function BoardEdit({ posts, setPosts }) {
  const { no } = useParams();
  const navigate = useNavigate();

  const post = posts.find((item) => item.no === Number(no));

  if (!post) {
    return (
      <BoardLayout right={<TrendGuide posts={posts} mode="edit" />}>
        <section className="page_card">
          <h2>게시글을 찾을 수 없습니다.</h2>
          <Link to="/" className="primary_btn">
            목록으로
          </Link>
        </section>
      </BoardLayout>
    );
  }

  const [category, setCategory] = useState(post.category);
  const [title, setTitle] = useState(post.title);
  const [writer, setWriter] = useState(post.writer);
  const [password, setPassword] = useState("");
  const [content, setContent] = useState(post.content);

  function handleSubmit(e) {
    e.preventDefault();

    if (password !== post.password) {
      alert("비밀번호가 일치하지 않습니다.");
      return;
    }

    if (title.trim() === "") {
      alert("제목을 입력해주세요.");
      return;
    }

    if (writer.trim() === "") {
      alert("작성자를 입력해주세요.");
      return;
    }

    if (content.trim() === "") {
      alert("내용을 입력해주세요.");
      return;
    }

    const updatedPosts = posts.map((item) =>
      item.no === Number(no)
        ? {
            ...item,
            category,
            title,
            writer,
            content,
          }
        : item
    );

    setPosts(updatedPosts);

    navigate(`/view/${no}`);
  }

  function handleDelete() {
  if (password !== post.password) {
    alert("비밀번호가 일치하지 않습니다.");
    return;
  }

  const result = confirm("정말 이 게시글을 삭제하시겠습니까?");

  if (!result) {
    return;
  }

  const filteredPosts = posts.filter((item) => item.no !== Number(no));

  setPosts(filteredPosts);

  navigate("/");
}

  return (
    <BoardLayout right={<TrendGuide posts={posts} mode="edit" />}>
      <PostForm
        mode="edit"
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
        onDelete={handleDelete}
        cancelPath={`/view/${post.no}`}
      />
    </BoardLayout>
  );
}

export default BoardEdit;