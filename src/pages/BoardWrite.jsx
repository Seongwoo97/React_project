import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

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
      title: title,
      content: content,
      writer: writer,
      password: password,
      category: category,
      views: 0,
      likes: 0,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setPosts([...posts, newPost]);

    navigate("/");
  }

  return (
    <div className="board_wrap">
      <div className="board_title">
        <h2>글쓰기</h2>
        <p>자유롭게 게시글을 작성해보세요.</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="board_write">
          <div className="title">
            <label>제목</label>
            <input
              type="text"
              placeholder="제목을 입력하세요"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="info">
            <div>
              <label>카테고리</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="자유">자유</option>
                <option value="취미">취미</option>
                <option value="직업">직업</option>
                <option value="기획">기획</option>
                <option value="개발">개발</option>
              </select>
            </div>

            <div>
              <label>작성자</label>
              <input
                type="text"
                placeholder="작성자"
                value={writer}
                onChange={(e) => setWriter(e.target.value)}
              />
            </div>

            <div>
              <label>비밀번호</label>
              <input
                type="password"
                placeholder="수정/삭제용 비밀번호"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div className="content">
            <label>내용</label>
            <textarea
              placeholder="내용을 입력하세요"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>
        </div>

        <div className="bt_wrap">
          <button type="submit" className="on">
            등록
          </button>
          <Link to="/">취소</Link>
        </div>
      </form>
    </div>
  );
}

export default BoardWrite;