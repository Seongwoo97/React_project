function ReactionBox({
  post,
  commentText,
  setCommentText,
  onLike,
  onAddComment,
  onDeleteComment,
}) {
  const comments = post.comments || [];

  return (
    <section className="page_card reaction_box">
      <div className="section_header">
        <div>
          <h2>반응</h2>
          <p>게시글에 대한 반응을 확인해보세요.</p>
        </div>

        <button type="button" className="outline_btn" onClick={onLike}>
          ❤ 좋아요 {post.likes}
        </button>
      </div>

      <div className="comment_area">
        <h3>댓글 {comments.length}</h3>

        <form className="comment_form" onSubmit={onAddComment}>
          <input
            type="text"
            placeholder="댓글을 입력하세요"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
          />

          <button type="submit" className="primary_btn">
            등록
          </button>
        </form>

        <div className="comment_list">
          {comments.length === 0 ? (
            <p className="empty_text">아직 댓글이 없습니다.</p>
          ) : (
            comments.map((comment) => (
              <div className="comment_item" key={comment.id}>
                <div>
                  <strong>{comment.writer}</strong>
                  <span>{comment.createdAt}</span>
                </div>

                <p>{comment.content}</p>

                <button
                  type="button"
                  className="text_btn"
                  onClick={() => onDeleteComment(comment.id)}
                >
                  삭제
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

export default ReactionBox;