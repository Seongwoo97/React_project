import { Link } from "react-router-dom";

function BoardTable({ posts }) {
  return (
    <>
      <table className="board_list">
        <thead>
          <tr>
            <th>번호</th>
            <th>카테고리</th>
            <th>제목</th>
            <th>글쓴이</th>
            <th>작성일</th>
            <th>조회수</th>
            <th>좋아요</th>
            <th>댓글</th>
          </tr>
        </thead>

        <tbody>
          {posts.length === 0 ? (
            <tr>
              <td colSpan="8" className="empty_table">
                검색 결과가 없습니다.
              </td>
            </tr>
          ) : (
            posts.map((post) => (
              <tr key={post.no}>
                <td>{post.no}</td>
                <td>
                  <span className="category_badge">{post.category}</span>
                </td>
                <td>
                  <Link to={`/view/${post.no}`}>{post.title}</Link>
                </td>
                <td>{post.writer}</td>
                <td>{post.createdAt}</td>
                <td>{post.views}</td>
                <td>❤ {post.likes}</td>
                <td>💬 {post.comments ? post.comments.length : 0}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <div className="mobile_post_list">
        {posts.map((post) => (
          <Link
            to={`/view/${post.no}`}
            className="mobile_post_card"
            key={post.no}
          >
            <div className="mobile_post_top">
              <span className="category_badge">{post.category}</span>
              <span>#{post.no}</span>
            </div>

            <strong>{post.title}</strong>

            <div className="mobile_post_meta">
              <span>{post.writer}</span>
              <span>{post.createdAt}</span>
            </div>

            <div className="mobile_post_stats">
              <span>조회 {post.views}</span>
              <span>❤ {post.likes}</span>
              <span>💬 {post.comments ? post.comments.length : 0}</span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}

export default BoardTable;