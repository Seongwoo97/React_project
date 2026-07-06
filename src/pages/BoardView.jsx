import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import BoardLayout from "../components/layout/BoardLayout";
import TrendGuide from "../components/trend/TrendGuide";
import PostDetail from "../components/board/PostDetail";
import ReactionBox from "../components/board/ReactionBox";

function BoardView({ posts, setPosts }) {
  const { no } = useParams();

  const [commentText, setCommentText] = useState("");

  useEffect(() => {
    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post.no === Number(no)
          ? { ...post, views: post.views + 1 }
          : post
      )
    );
  }, [no, setPosts]);

  const post = posts.find((item) => item.no === Number(no));

  function handleLike() {
    setPosts((prevPosts) =>
      prevPosts.map((item) =>
        item.no === Number(no)
          ? { ...item, likes: item.likes + 1 }
          : item
      )
    );
  }

  function handleAddComment(e) {
  e.preventDefault();

  if (commentText.trim() === "") {
    alert("댓글 내용을 입력해주세요.");
    return;
  }

  const newComment = {
    id: Date.now(),
    writer: "익명",
    content: commentText,
    createdAt: new Date().toISOString().slice(0, 10),
  };

  setPosts((prevPosts) =>
    prevPosts.map((item) =>
      item.no === Number(no)
        ? {
            ...item,
            comments: [...(item.comments || []), newComment],
          }
        : item
    )
  );

  setCommentText("");
}

function handleDeleteComment(commentId) {
  setPosts((prevPosts) =>
    prevPosts.map((item) =>
      item.no === Number(no)
        ? {
            ...item,
            comments: (item.comments || []).filter(
              (comment) => comment.id !== commentId
            ),
          }
        : item
    )
  );
}

  if (!post) {
    return (
      <BoardLayout right={<TrendGuide posts={posts} mode="view" />}>
        <section className="page_card">
          <h2>게시글을 찾을 수 없습니다.</h2>
          <Link to="/" className="primary_btn">목록으로</Link>
        </section>
      </BoardLayout>
    );
  }

  return (
    <BoardLayout right={<TrendGuide posts={posts} mode="view" />}>
      <PostDetail post={post} />
      <ReactionBox
        post={post}
        commentText={commentText}
        setCommentText={setCommentText}
        onLike={handleLike}
        onAddComment={handleAddComment}
        onDeleteComment={handleDeleteComment}
      />

      <div className="bottom_actions">
        <Link to="/" className="outline_btn">
          목록으로
        </Link>
      </div>
    </BoardLayout>
  );
}

export default BoardView;