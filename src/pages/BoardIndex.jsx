import { Link } from "react-router-dom"

function BoardIndex({posts}){
    return(
        <div className="board_wrap">
            <div className="board_title">
                <h2>자유 게시판</h2>
                <p>현재 인기 토픽을 확인하고 자유롭게 글을 작성해보세요</p>
            </div>

            <div className="board_list_wrap">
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
                        </tr>
                    </thead>

                    <tbody>
                        {posts.map((post)=>(
                            <tr key={post.no}>
                                <td>{post.no}</td>
                                <td>{post.category}</td>
                                <td><Link to={`/view/${post.no}`}>{post.title}</Link></td>
                                <td>{post.writer}</td>
                                <td>{post.createAt}</td>
                                <td>{post.views}</td>
                                <td>{post.likes}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <div className="bt_wrap">
                    <Link to="/write" className="on">
                        글쓰기
                    </Link>

                </div>

            </div>

        </div>
    )
}
export default BoardIndex