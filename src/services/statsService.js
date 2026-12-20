
export function getRoleStats(users) {
  const roles = ['admin', 'moderator', 'creator', 'user'];

  return roles.map(role => ({
    name: role,
    value: users.filter(user => user.role === role).length
  }));
}

export function getStatusStats(users) {
  const statuses = ['active', 'suspended', 'banned'];

  return statuses.map(status => ({
    name: status,
    value: users.filter(user => user.status === status).length
  }));
}

export function getSignupStats(users) {
  const months = [];

  for (let i = 5; i >= 0; i--) {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() - i);

    months.push({
      month: date.toLocaleString('en-US', { month: 'short' }),
      year: date.getFullYear(),
      count: 0
    });
  }

  users.forEach(user => {
    const date = new Date(user.createdAt);

    const month = months.find(
      item =>
        item.month === date.toLocaleString('en-US', { month: 'short' }) &&
        item.year === date.getFullYear()
    );

    if (month) month.count++;
  });

  return months.map(item => ({
    month: `${item.month} ${item.year}`,
    signups: item.count
  }));
}

export function getPostsStats(posts) {
  const months = [];

  for (let i = 5; i >= 0; i--) {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() - i);

    months.push({
      month: date.toLocaleString('en-US', { month: 'short' }),
      year: date.getFullYear(),
      count: 0
    });
  }

  posts.forEach(post => {
    const date = new Date(post.createdAt);

    const month = months.find(
      item =>
        item.month === date.toLocaleString('en-US', { month: 'short' }) &&
        item.year === date.getFullYear()
    );

    if (month) month.count++;
  });

  return months.map(item => ({
    month: `${item.month} ${item.year}`,
    posts: item.count
  }));
}

export function getHashtagStats(posts) {
  const counts = {};

  posts.forEach(post => {
    post.hashtags.forEach(tag => {
      counts[tag] = (counts[tag] || 0) + 1;
    });
  });

  return Object.entries(counts)
    .map(([hashtag, count]) => ({
      hashtag,
      count
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);
}

export function getCreatorStats(users, posts) {
  return users
    .filter(user => user.role === 'creator')
    .map(user => ({
      name: user.name,
      posts: posts.filter(post => post.userId === user.id).length,
      followers: user.followers
    }))
    .sort((a, b) => b.posts - a.posts)
    .slice(0, 10);
}
