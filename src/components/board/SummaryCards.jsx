function SummaryCards({ posts }) {
  const totalPosts = posts.length;

  const totalViews = posts.reduce((sum, post) => {
    return sum + post.views;
  }, 0);

  const totalLikes = posts.reduce((sum, post) => {
    return sum + post.likes;
  }, 0);

  const totalComments = posts.reduce((sum, post) => {
    return sum + (post.comments ? post.comments.length : 0);
  }, 0);

  return (
    <section className="summary_grid">
      <div className="summary_card">
        <span>📋</span>
        <div>
          <p>전체 게시글</p>
          <strong>{totalPosts}</strong>
        </div>
      </div>

      <div className="summary_card">
        <span>👀</span>
        <div>
          <p>전체 조회수</p>
          <strong>{totalViews}</strong>
        </div>
      </div>

      <div className="summary_card">
        <span>❤</span>
        <div>
          <p>전체 좋아요</p>
          <strong>{totalLikes}</strong>
        </div>
      </div>

      <div className="summary_card">
        <span>💬</span>
        <div>
          <p>전체 댓글</p>
          <strong>{totalComments}</strong>
        </div>
      </div>
    </section>
  );
}

export default SummaryCards;