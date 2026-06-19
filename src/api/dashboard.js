import { apiFetch } from './client';

export function fetchDashboard() {
  return apiFetch('/api/dashboard');
}

export function cycleClassAttendance(classId) {
  return apiFetch(`/api/dashboard/attendance/${classId}/cycle`, { method: 'POST' });
}

export function logMetric(metricLabel) {
  return apiFetch('/api/dashboard/metrics/log', {
    method: 'POST',
    body: JSON.stringify({ metric: metricLabel }),
  });
}

export function logStudyStreak() {
  return logMetric('Study Streak');
}

export function togglePlanTask(taskId) {
  return apiFetch(`/api/dashboard/tasks/${taskId}/toggle`, { method: 'POST' });
}

export function advanceCourse(courseId) {
  return apiFetch(`/api/dashboard/courses/${courseId}/advance`, { method: 'POST' });
}

export function cycleDeadline(deadlineId) {
  return apiFetch(`/api/dashboard/deadlines/${deadlineId}/cycle`, { method: 'POST' });
}

export function addStudyHours(hours = 1) {
  return apiFetch('/api/dashboard/study-goal/add-hours', {
    method: 'POST',
    body: JSON.stringify({ hours }),
  });
}

export function clearNotifications() {
  return apiFetch('/api/dashboard/notifications/clear', { method: 'POST' });
}

export function updateStudyOverview(tab, subject) {
  return apiFetch('/api/dashboard/study-overview', {
    method: 'PATCH',
    body: JSON.stringify({ tab, subject }),
  });
}

export function runQuickAction(label) {
  return apiFetch('/api/dashboard/quick-actions', {
    method: 'POST',
    body: JSON.stringify({ label }),
  });
}
