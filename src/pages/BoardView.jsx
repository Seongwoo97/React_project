import { Link, useParams } from "react-router-dom"
import { useEffect } from "react"

function BoardView({ posts, setPosts }){

    const {no}= useParams();

    useEffect(()=> {
        setPosts((prevPosts) =>
            prevPosts.map((post) =>
                post.no === Number(no)
                    ? {...post, views: post.views + 1}
                : post
            )
        );
    }, [no, setPosts]);


    const post = posts.find((item) => item.no === Number(no));

    if (!post) {
        return(
            <div className="board_wrap">
                <h2>게시글을 찾을 수 없습니다.</h2>
                <Link to="/">목록으로</Link>

            </div>
        );
    }

    return(
        <div className="board_wrap">
            <div className="board_title">
                <h2>게시글 상세보기</h2>
                <p>선택한 게시글의 내용을 확인할 수 있습니다</p>
            </div>

            <div className="board_view">
                <div className="title">{post.title}</div>

                <div className="info">
                    <span>번호: {post.no}</span>
                    <span>카테고리: {post.category}</span>
                    <span>글쓴이: {post.writer}</span>
                    <span>작성일: {post.createdAt}</span>
                    <span>조회수: {post.views}</span>
                    <span>좋아요: {post.likes}</span>
                </div>

                <div className="content">
                    {post.content}
                </div>
            </div>

            <div className="bt_wrap">
                <Link to="/">목록</Link>
                <Link to={`/edit/${post.no}`} className="on">수정</Link>

            </div>

        </div>
    )
}
export default BoardView