import SideBar from "./SideBar";
import TopBar from "./TopBar";

function BoardLayout({ children, right, topBar }) {
  return (
    <div className="app_layout">
      <SideBar />

      <div className="page_area">
        {topBar ? topBar : <TopBar />}

        <div className="content_layout">
          <main className="main_content">{children}</main>

          {right && <aside className="right_panel">{right}</aside>}
        </div>
      </div>
    </div>
  );
}

export default BoardLayout;