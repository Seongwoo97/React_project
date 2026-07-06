import {
  getTopPosts,
  getPopularKeywords,
  getCategoryStats,
  getTrendGuideText,
} from "../../utils/analyzePosts";

function TrendGuide({ posts, mode = "index" }) {
  const topPosts = getTopPosts(posts, 5);
  const keywords = getPopularKeywords(posts);
  const categoryStats = getCategoryStats(posts);
  const guideText = getTrendGuideText(posts);

  const titleByMode = {
    index: "현재 게시판 트렌드",
    view: "함께 보면 좋은 흐름",
    write: "인기글 작성 가이드",
    edit: "수정 참고 가이드",
  };

  return (
    <div className="trend_panel">
      <section className="trend_card">
        <div className="trend_title">🔥 인기 게시글 TOP5</div>

        <ol className="trend_list">
          {topPosts.map((post) => (
            <li key={post.no}>
              <span>{post.title}</span>
              <small>조회 {post.views} · ❤ {post.likes}</small>
            </li>
          ))}
        </ol>
      </section>

      <section className="trend_card">
        <div className="trend_title"># 인기 키워드</div>

        <div className="keyword_list">
          {keywords.length === 0 ? (
            <span>분석 대기</span>
          ) : (
            keywords.map((keyword) => (
              <span key={keyword}># {keyword}</span>
            ))
          )}
        </div>
      </section>

      <section className="trend_card">
        <div className="trend_title">📊 인기 카테고리</div>

        <div className="category_rank">
          {categoryStats.slice(0, 4).map((item, index) => (
            <div className="category_rank_item" key={item.category}>
              <div>
                <strong>
                  {index + 1}. {item.category}
                </strong>
                <p>게시글 {item.count}개</p>
              </div>

              <span>평균 조회 {item.averageViews}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="trend_card guide_card">
        <div className="trend_title">💡 {titleByMode[mode]}</div>
        <p>{guideText}</p>
      </section>
    </div>
  );
}

export default TrendGuide;