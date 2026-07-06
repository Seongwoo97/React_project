import { Link } from "react-router-dom";

function PostDetail({ post }) {
  return (
    <section className="page_card">
      <div className="post_header">
        <div>
          <span className="category_badge">{post.category}</span>
          <h2>{post.title}</h2>
        </div>

        <Link to={`/edit/${post.no}`} className="primary_btn">
          수정하기
        </Link>
      </div>

      <div className="post_meta">
        <span>글쓴이 {post.writer}</span>
        <span>작성일 {post.createdAt}</span>
        <span>조회수 {post.views}</span>
        <span>좋아요 {post.likes}</span>
      </div>

      <div className="post_content">
        {post.content}
      </div>
    </section>
  );
}

export default PostDetail;