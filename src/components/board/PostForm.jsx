import { Link } from "react-router-dom";

function PostForm({
  mode,
  category,
  setCategory,
  title,
  setTitle,
  writer,
  setWriter,
  password,
  setPassword,
  content,
  setContent,
  onSubmit,
  onDelete,
  cancelPath,
}) {
  const isEdit = mode === "edit";

  return (
    <section className="page_card">
      <div className="section_header">
        <div>
          <h2>{isEdit ? "게시글 수정" : "새 게시글 작성"}</h2>
          <p>
            {isEdit
              ? "작성 시 입력한 비밀번호를 확인한 뒤 수정할 수 있습니다."
              : "자유롭게 게시글을 작성해보세요."}
          </p>
        </div>
      </div>

      <form onSubmit={onSubmit} className="post_form">
        <div className="form_row">
          <label>카테고리</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="자유">자유</option>
            <option value="유머">유머</option>
            <option value="이슈">이슈</option>
            <option value="취미">취미</option>
            <option value="직업">직업</option>
            <option value="개발">개발</option>
            <option value="기획">기획</option>
          </select>
        </div>

        <div className="form_row">
          <label>제목</label>
          <input
            type="text"
            placeholder="제목을 입력하세요"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="form_row two_col">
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
            <label>{isEdit ? "비밀번호 확인" : "비밀번호"}</label>
            <input
              type="password"
              placeholder={
                isEdit
                  ? "작성 시 입력한 비밀번호"
                  : "수정/삭제용 비밀번호"
              }
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>

        <div className="form_row">
          <label>내용</label>
          <textarea
            placeholder="내용을 입력하세요"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>

        <div className="form_actions">
            <button type="submit" className="primary_btn">
                {isEdit ? "수정 완료" : "등록하기"}
            </button>

                {isEdit && (
                    <button type="button" className="danger_btn" onClick={onDelete}>
                    삭제
                    </button>
                )}

            <Link to={cancelPath} className="outline_btn">
                취소
            </Link>
        </div>
      </form>
    </section>
  );
}

export default PostForm;