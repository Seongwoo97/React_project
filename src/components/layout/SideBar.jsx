import { NavLink } from "react-router-dom";

function SideBar() {
  return (
    <aside className="side_bar">
      <div>
        <div className="side_logo">
          <div className="logo_icon">💬</div>
          <div>
            <h1>자유게시판</h1>
            <p>React SPA Board</p>
          </div>
        </div>

        <nav className="side_menu">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "side_menu_item active" : "side_menu_item"
            }
          >
            🏠 대시보드
          </NavLink>

          <NavLink
            to="/write"
            className={({ isActive }) =>
              isActive ? "side_menu_item active" : "side_menu_item"
            }
          >
            🖊️ 글쓰기
          </NavLink>

          <div className="side_menu_item disabled">⭐ 즐겨찾기</div>
          <div className="side_menu_item disabled">👤 내가 작성한 글</div>
          <div className="side_menu_item disabled">⚙️ 설정</div>
        </nav>
      </div>

      <div className="side_info">
        <strong>함께 만들어가는 자유게시판</strong>
        <p>다양한 의견을 나누고, 유익한 정보를 공유해요.</p>
      </div>
    </aside>
  );
}

export default SideBar;