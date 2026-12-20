
// Extract hashtags from a caption
export function extractHashtags(caption) {
  return caption.match(/#[a-zA-Z0-9_]+/g) || [];
}

// Calculate engagement rate for a user's posts
export function calculateEngagementRate(user, posts) {
  if (!user.followers || user.followers <= 0) {
    return 0;
  }

  const userPosts = posts.filter(
    post => post.userId === user.id
  );

  const totalEngagement = userPosts.reduce(
    (total, post) => total + post.likes + post.commentsCount,
    0
  );

  return Number(
    ((totalEngagement / user.followers) * 100).toFixed(2)
  );
}

// Format a date into a readable format
export function formatDate(date) {
  return new Date(date).toLocaleDateString('en-US', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
}

// Group records by month
export function groupByMonth(items, dateField = 'createdAt') {
  return items.reduce((groups, item) => {
    const date = new Date(item[dateField]);

    if (Number.isNaN(date.getTime())) {
      return groups;
    }

    const month = date.toLocaleString('en-US', {
      month: 'short',
      year: 'numeric'
    });

    if (!groups[month]) {
      groups[month] = [];
    }

    groups[month].push(item);

    return groups;
  }, {});
}
