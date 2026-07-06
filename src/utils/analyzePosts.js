export function getTopPosts(posts, count = 5) {
  return [...posts]
    .sort((a, b) => b.views - a.views)
    .slice(0, count);
}

export function getPopularKeywords(posts) {
  const topPosts = getTopPosts(posts, 5);

  const text = topPosts
    .map((post) => `${post.title} ${post.content}`)
    .join(" ");

  const stopWords = [
    "그리고",
    "하지만",
    "그래서",
    "저는",
    "나는",
    "이게",
    "있는",
    "없는",
    "합니다",
    "입니다",
    "대한",
    "관련",
    "것",
    "수",
    "좀",
    "더",
    "왜",
    "잘",
    "중",
  ];

  const words = text
    .replace(/[^\w가-힣\s]/g, " ")
    .split(/\s+/)
    .map((word) => word.trim())
    .filter((word) => word.length >= 2)
    .filter((word) => !stopWords.includes(word));

  const wordCount = {};

  words.forEach((word) => {
    wordCount[word] = (wordCount[word] || 0) + 1;
  });

  return Object.entries(wordCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([word]) => word);
}

export function getCategoryStats(posts) {
  const stats = {};

  posts.forEach((post) => {
    if (!stats[post.category]) {
      stats[post.category] = {
        category: post.category,
        count: 0,
        totalViews: 0,
        totalLikes: 0,
      };
    }

    stats[post.category].count += 1;
    stats[post.category].totalViews += post.views;
    stats[post.category].totalLikes += post.likes;
  });

  return Object.values(stats)
    .map((item) => ({
      ...item,
      averageViews: Math.round(item.totalViews / item.count),
      averageLikes: Math.round(item.totalLikes / item.count),
    }))
    .sort((a, b) => b.averageViews - a.averageViews);
}

export function getTrendGuideText(posts) {
  const keywords = getPopularKeywords(posts);
  const categoryStats = getCategoryStats(posts);
  const topCategory = categoryStats[0];

  if (!topCategory) {
    return "아직 분석할 게시글이 충분하지 않습니다.";
  }

  const mainKeyword = keywords[0] || "관심 주제";

  return `현재는 '${topCategory.category}' 카테고리의 평균 조회수가 높고, '${mainKeyword}' 관련 키워드가 자주 등장하고 있습니다. 글을 작성할 때 해당 흐름을 참고하면 더 많은 관심을 받을 가능성이 있습니다.`;
}