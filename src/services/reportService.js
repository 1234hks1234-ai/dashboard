
import { reports, posts, getNextId } from '../data/store';

export async function getReports() {
  return reports;
}

export async function createReport(postId, reporterId, reason) {
  const post = posts.find(
    post => post.id === Number(postId)
  );

  if (!post) {
    throw new Error('Post not found');
  }

  const report = {
    id: getNextId(reports),
    postId: Number(postId),
    reporterId: Number(reporterId),
    reason,
    status: 'pending',
    createdAt: new Date().toISOString()
  };

  reports.push(report);
  post.reportsCount += 1;

  return report;
}

export async function resolveReport(id, decision) {
  const report = reports.find(
    report => report.id === Number(id)
  );

  if (!report) {
    throw new Error('Report not found');
  }

  if (!['approve', 'remove'].includes(decision)) {
    throw new Error('Invalid decision');
  }

  const post = posts.find(
    post => post.id === report.postId
  );

  if (!post) {
    throw new Error('Reported post not found');
  }

  report.status = decision === 'approve' ? 'approved' : 'removed';

  if (decision === 'remove') {
    post.status = 'removed';
  }

  return report;
}
