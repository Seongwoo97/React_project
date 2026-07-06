function TopBar({
  keyword = "",
  setKeyword,
  category = "전체",
  setCategory,
  sortType = "latest",
  setSortType,
}) {
  return (
    <header className="top_bar">
      <div className="search_box">
        🔍
        <input
          type="text"
          placeholder="제목, 내용, 작성자로 검색하세요"
          value={keyword}
          onChange={(e) => setKeyword && setKeyword(e.target.value)}
        />
      </div>

      <select
        className="top_select"
        value={category}
        onChange={(e) => setCategory && setCategory(e.target.value)}
      >
        <option value="전체">전체 카테고리</option>
        <option value="자유">자유게시판</option>
        <option value="유머">유머게시판</option>
        <option value="이슈">이슈게시판</option>
        <option value="취미">취미게시판</option>
        <option value="직업">직업게시판</option>
        <option value="개발">개발게시판</option>
        <option value="기획">기획게시판</option>
      </select>

      <select
        className="top_select"
        value={sortType}
        onChange={(e) => setSortType && setSortType(e.target.value)}
      >
        <option value="latest">최신순</option>
        <option value="views">조회수순</option>
        <option value="likes">좋아요순</option>
      </select>

      <div className="user_box">
        <span className="user_icon">👤</span>
        <strong>홍길동</strong>
      </div>
    </header>
  );
}

export default TopBar;