export const TYPE_STYLES = {
  'Theory Exam': {
    pill: 'text-purple-400 bg-purple-500/15 border-purple-500/30',
    dot: 'bg-purple-500',
    iconBg: 'bg-purple-500/20',
    iconText: 'text-purple-400',
  },
  'Lab Exam': {
    pill: 'text-emerald-400 bg-emerald-500/15 border-emerald-500/30',
    dot: 'bg-emerald-500',
    iconBg: 'bg-emerald-500/20',
    iconText: 'text-emerald-400',
  },
  Viva: {
    pill: 'text-blue-400 bg-blue-500/15 border-blue-500/30',
    dot: 'bg-blue-500',
    iconBg: 'bg-blue-500/20',
    iconText: 'text-blue-400',
  },
  Quiz: {
    pill: 'text-orange-400 bg-orange-500/15 border-orange-500/30',
    dot: 'bg-orange-500',
    iconBg: 'bg-orange-500/20',
    iconText: 'text-orange-400',
  },
};

export const TAB_FILTERS = {
  Overview: () => true,
  Exams: (a) => a.type === 'Theory Exam',
  Quizzes: (a) => a.type === 'Quiz',
  'Lab Exams': (a) => a.type === 'Lab Exam',
  Viva: (a) => a.type === 'Viva',
  Review: (a) => a.status === 'pending_result' || a.status === 'completed',
};

export function filterAssessments(assessments, activeTab) {
  const predicate = TAB_FILTERS[activeTab] ?? TAB_FILTERS.Overview;
  return assessments.filter(predicate);
}

export function sortByDate(assessments) {
  return [...assessments].sort((a, b) => a.daysLeftInt - b.daysLeftInt);
}

export function getDaysLeftStyle(daysLeft) {
  if (daysLeft <= 1) return 'text-red-400';
  if (daysLeft <= 2) return 'text-amber-400';
  if (daysLeft <= 5) return 'text-orange-400';
  return 'text-slate-400';
}

export function getReminderCountdown(daysLeft, daysLeftText) {
  if (daysLeft <= 1) return { text: daysLeftText === 'Tomorrow' ? 'In 18h 30m' : daysLeftText, color: 'text-orange-400' };
  if (daysLeft <= 2) return { text: 'In 2 Days', color: 'text-red-400' };
  return { text: daysLeftText, color: 'text-slate-400' };
}

export function parseDayFromDate(dateStr) {
  const match = dateStr.match(/(\w+)\s+(\d+),/);
  if (!match) return null;
  const months = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
  const month = months[match[1]];
  const day = parseInt(match[2], 10);
  if (month === undefined) return null;
  return { month, day };
}

export function getCalendarMarkers(assessments, monthName) {
  const markers = {};
  const monthMap = {
    january: 0, february: 1, march: 2, april: 3, may: 4, june: 5,
    july: 6, august: 7, september: 8, october: 9, november: 10, december: 11
  };
  const activeMonthIdx = monthMap[monthName?.toLowerCase()];

  assessments.forEach((a) => {
    const parsed = parseDayFromDate(a.date);
    if (parsed && (activeMonthIdx === undefined || parsed.month === activeMonthIdx)) {
      markers[parsed.day] = a.type;
    }
  });
  return markers;
}

export function findNextAssessment(assessments) {
  const upcoming = assessments
    .filter((a) => a.status === 'upcoming')
    .sort((a, b) => a.daysLeftInt - b.daysLeftInt);
  return upcoming[0] ?? null;
}
