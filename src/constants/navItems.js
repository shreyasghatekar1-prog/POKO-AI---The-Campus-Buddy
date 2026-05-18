export function getNavItems(activeLabel = 'Dashboard') {
  const labels = [
    { label: 'Dashboard', icon: 'LayoutDashboard' },
    { label: 'Chat with AI', icon: 'MessageSquare' },
    { label: 'Study Hub', icon: 'BookOpen' },
    { label: 'Tasks & Goals', icon: 'CheckSquare' },
    { label: 'Resources', icon: 'FolderOpen' },
    { label: 'Exams & Quizzes', icon: 'GraduationCap' },
    { label: 'Progress', icon: 'TrendingUp' },
    { label: 'Settings', icon: 'Settings' },
  ];

  return labels.map((item) => ({
    ...item,
    active: item.label === activeLabel,
  }));
}
