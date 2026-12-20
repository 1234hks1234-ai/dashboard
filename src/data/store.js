
import usersData from './users.json';
import postsData from './posts.json';
import commentsData from './comments.json';
import reportsData from './reports.json';
import auditLogData from './auditLog.json';

// Shared in-memory data
export let users = [...usersData];
export let posts = [...postsData];
export let comments = [...commentsData];
export let reports = [...reportsData];
export let auditLogs = [...auditLogData];

// Generate the next ID
export function getNextId(items) {
  return items.length
    ? Math.max(...items.map(item => item.id)) + 1
    : 1;
}
