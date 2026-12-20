

import { posts } from '../data/store';

export async function getPosts() {
  return posts;
}

export async function getPostsByUser(userId) {
  return posts.filter(
    post => post.userId === Number(userId)
  );
}

export async function likePost(id) {
  const post = posts.find(
    post => post.id === Number(id)
  );

  if (!post) {
    throw new Error('Post not found');
  }

  post.likes += 1;

  return post;
}

export async function removePost(id) {
  const post = posts.find(
    post => post.id === Number(id)
  );

  if (!post) {
    throw new Error('Post not found');
  }

  post.status = 'removed';

  return post;
}
