const fs = require('fs');
const path = require('path');

const output = path.join(__dirname, '..', 'src', 'data');

const names = [
  'Ali Khan', 'Sara Ahmed', 'Usman Malik', 'Ayesha Noor',
  'Hamza Shah', 'Fatima Ali', 'Bilal Hussain', 'Zara Iqbal',
  'Ahmed Raza', 'Hira Tariq', 'Omar Farooq', 'Mariam Aslam',
  'Daniyal Sheikh', 'Noor Fatima', 'Saad Qureshi', 'Anaya Khan',
  'Hassan Abbas', 'Mehak Javed', 'Taha Siddiqui', 'Eman Rauf',
  'Rayan Ahmed', 'Laiba Zafar', 'Abdullah Mir', 'Areeba Saeed',
  'Zain Butt', 'Iqra Khalid', 'Farhan Ali', 'Maha Tariq',
  'Sameer Khan', 'Sana Malik'
];

const cities = ['Lahore', 'Karachi', 'Islamabad', 'Peshawar', 'Multan'];
const roles = [
  'admin', 'admin',
  'moderator', 'moderator', 'moderator',
  'creator', 'creator', 'creator', 'creator', 'creator', 'creator',
  ...Array(19).fill('user')
];

const passwords = {
  1: 'Admin@123',
  3: 'Moderator@123',
  6: 'Creator@123',
  12: 'User@123'
};

function randomItem(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function randomDate(daysAgo = 180) {
  const date = new Date();
  date.setDate(date.getDate() - Math.floor(Math.random() * daysAgo));
  return date.toISOString();
}

// ---------------- USERS ----------------

const users = names.map((name, index) => {
  const id = index + 1;
  let status = 'active';

  if (id === 20) status = 'suspended';
  if (id === 21 || id === 22) status = 'banned';

  const username = name.toLowerCase().replaceAll(' ', '') + id;

  return {
    id,
    name,
    username,
    email: `${username}@example.com`,
    password: passwords[id] || null,
    phone: `0300${String(1000000 + id).slice(-7)}`,
    city: randomItem(cities),
    bio: `Hello! I am ${name}. Welcome to my profile.`,
    avatar: `https://i.pravatar.cc/150?img=${id}`,
    role: roles[index],
    status,
    followers: Math.floor(Math.random() * 10000),
    createdAt: randomDate()
  };
});

// ---------------- POSTS ----------------

const hashtags = [
  '#travel', '#food', '#fitness', '#art',
  '#lahore', '#photography', '#fashion',
  '#technology', '#nature', '#lifestyle'
];

const captions = [
  'Enjoying a beautiful day',
  'A new adventure begins',
  'Sharing something special today',
  'Creating memories that last',
  'A little inspiration for everyone',
  'Working on something exciting',
  'Life is better with creativity'
];

const posts = Array.from({ length: 110 }, (_, index) => {
  const id = index + 1;
  const selectedTags = [...new Set(
    Array.from({ length: 2 + Math.floor(Math.random() * 3) }, () =>
      randomItem(hashtags)
    )
  )];

  return {
    id,
    userId: randomItem(users).id,
    image: `https://picsum.photos/seed/POST${id}/400/400`,
    caption: `${randomItem(captions)} ${selectedTags.join(' ')}`,
    hashtags: selectedTags,
    likes: Math.floor(Math.random() * 5000),
    commentsCount: 0,
    reportsCount: 0,
    status: Math.random() < 0.08 ? 'removed' : 'visible',
    createdAt: randomDate()
  };
});

// ---------------- COMMENTS ----------------

const commentTexts = [
  'Amazing post!',
  'Really beautiful.',
  'Great work!',
  'Love this!',
  'Thanks for sharing.',
  'This is inspiring.',
  'Wonderful picture!',
  'Keep it up!'
];

const comments = Array.from({ length: 160 }, (_, index) => {
  const post = randomItem(posts);

  return {
    id: index + 1,
    postId: post.id,
    userId: randomItem(users).id,
    text: randomItem(commentTexts),
    createdAt: randomDate()
  };
});

comments.forEach(comment => {
  const post = posts.find(p => p.id === comment.postId);
  post.commentsCount++;
});

// ---------------- REPORTS ----------------

const reportReasons = [
  'Spam',
  'Inappropriate content',
  'Harassment',
  'False information',
  'Copyright violation'
];

const reports = Array.from({ length: 18 }, (_, index) => {
  const post = randomItem(posts);

  return {
    id: index + 1,
    postId: post.id,
    reporterId: randomItem(users).id,
    reason: randomItem(reportReasons),
    status: randomItem(['pending', 'approved', 'removed']),
    createdAt: randomDate()
  };
});

reports.forEach(report => {
  const post = posts.find(p => p.id === report.postId);
  post.reportsCount++;
});

// ---------------- AUDIT LOG ----------------

const auditActions = [
  'User created',
  'Post removed',
  'User suspended',
  'Report reviewed',
  'User role updated',
  'Post approved',
  'User unbanned',
  'Login successful'
];

const auditLog = Array.from({ length: 8 }, (_, index) => ({
  id: index + 1,
  userId: randomItem(users.filter(u => u.role === 'admin' || u.role === 'moderator')).id,
  action: auditActions[index],
  details: `Sample audit activity: ${auditActions[index]}`,
  createdAt: randomDate()
}));

// ---------------- SAVE FILES ----------------

const files = {
  'users.json': users,
  'posts.json': posts,
  'comments.json': comments,
  'reports.json': reports,
  'auditLog.json': auditLog
};

for (const [filename, data] of Object.entries(files)) {
  fs.writeFileSync(
    path.join(output, filename),
    JSON.stringify(data, null, 2)
  );

  console.log(`Created ${filename}: ${data.length} records`);
}

console.log('\nSeed data generation completed!');