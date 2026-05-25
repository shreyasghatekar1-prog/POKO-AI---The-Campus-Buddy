export const PRIORITY_STYLES = {
  high: 'text-red-400 bg-red-500/10 border-red-500/30',
  medium: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
  low: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
};

export const CATEGORY_COLORS = {
  study: '#6366f1',
  personal: '#ec4899',
  other: '#3b82f6',
};

export function deriveTaskStats(taskItems) {
  const total = taskItems.length;
  const completed = taskItems.filter((t) => t.isCompleted).length;
  const pending = total - completed;
  const completionPercent = total > 0 ? Math.round((completed / total) * 100) : 0;

  const categoryCounts = { study: 0, personal: 0, other: 0 };
  taskItems.forEach((t) => {
    if (categoryCounts[t.category] !== undefined) {
      categoryCounts[t.category] += 1;
    }
  });

  const categoryBreakdown = Object.entries(categoryCounts).map(([key, count]) => ({
    category: key,
    count,
    percent: total > 0 ? Math.round((count / total) * 100) : 0,
  }));

  return {
    total,
    completed,
    pending,
    completionPercent,
    categoryCounts,
    categoryBreakdown,
  };
}

export function filterTasks(taskItems, filter) {
  if (filter === 'all') return taskItems;
  return taskItems.filter((t) => t.category === filter);
}

export function sortTasksByPriority(taskItems) {
  const order = { high: 0, medium: 1, low: 2 };
  return [...taskItems].sort((a, b) => order[a.priority] - order[b.priority]);
}
