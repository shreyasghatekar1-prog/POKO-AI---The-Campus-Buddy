export function getNavItems(activeLabel = 'Dashboard') {
  const labels = [
    { label: 'Dashboard', icon: 'LayoutDashboard' },
    { label: 'Chat with AI', icon: 'MessageSquare' },
    { label: 'Study Hub', icon: 'BookOpen' },
    { label: 'Tasks & Goals', icon: 'CheckSquare' },
    { label: 'Exams & Quizzes', icon: 'GraduationCap' },
    { label: 'Settings', icon: 'Settings' },
  ];

  return labels.map((item) => ({
    ...item,
    active: item.label === activeLabel,
  }));
}
