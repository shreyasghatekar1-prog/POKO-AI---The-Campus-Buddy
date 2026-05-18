import AppShell from '../components/layout/AppShell';
import StudyHubHeader from '../components/study-hub/StudyHubHeader';
import AcademicProfileCard from '../components/study-hub/AcademicProfileCard';
import CurriculumOverviewCard from '../components/study-hub/CurriculumOverviewCard';
import CoursesSection from '../components/study-hub/CoursesSection';
import CustomizeCurriculum from '../components/study-hub/CustomizeCurriculum';
import RecommendedSection from '../components/study-hub/RecommendedSection';

const studyHubState = {
  page: {
    title: 'Study Hub',
    subtitle: 'Your personalized academic command center.',
  },
  notifications: { count: 3 },
  academicProfile: {
    branch: 'Computer Science Engineering',
    semester: '3rd Semester',
    university: 'Mumbai University',
    academicYear: '2024 - 2025',
  },
  curriculumOverview: {
    overallProgress: 68,
    completed: 12,
    inProgress: 5,
    notStarted: 2,
  },
  courses: [
    {
      id: 'dsa',
      iconType: 'code',
      title: 'Data Structures & Algorithms',
      code: 'CS301',
      progressPercent: 75,
      counts: { topics: 12, notes: 8, quizzes: 15 },
    },
    {
      id: 'dbms',
      iconType: 'database',
      title: 'Database Management Systems',
      code: 'CS302',
      progressPercent: 60,
      counts: { topics: 10, notes: 6, quizzes: 12 },
    },
    {
      id: 'os',
      iconType: 'gear',
      title: 'Operating Systems',
      code: 'CS303',
      progressPercent: 40,
      counts: { topics: 8, notes: 5, quizzes: 10 },
    },
    {
      id: 'networks',
      iconType: 'network',
      title: 'Computer Networks',
      code: 'CS304',
      progressPercent: 30,
      counts: { topics: 9, notes: 4, quizzes: 8 },
    },
    {
      id: 'discrete',
      iconType: 'math',
      title: 'Discrete Mathematics',
      code: 'MA201',
      progressPercent: 80,
      counts: { topics: 14, notes: 10, quizzes: 18 },
    },
    {
      id: 'oop',
      iconType: 'oop',
      title: 'Object Oriented Programming',
      code: 'CS305',
      progressPercent: 65,
      counts: { topics: 11, notes: 7, quizzes: 14 },
    },
    {
      id: 'security',
      iconType: 'security',
      title: 'Cyber Security Fundamentals',
      code: 'CS306',
      progressPercent: 20,
      counts: { topics: 6, notes: 3, quizzes: 6 },
    },
  ],
  aiRecommendation: {
    title: 'Design and Analysis of Algorithms',
    tag: 'Elective',
    description: 'Boost your problem solving skills and DSA knowledge.',
  },
};

export default function StudyHub({ onNavigate }) {
  const {
    page,
    notifications,
    academicProfile,
    curriculumOverview,
    courses,
    aiRecommendation,
  } = studyHubState;

  return (
    <AppShell activePage="Study Hub" onNavigate={onNavigate}>
      <div className="p-8">
        <StudyHubHeader
          title={page.title}
          subtitle={page.subtitle}
          notificationCount={notifications.count}
        />

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-5 mb-8">
          <AcademicProfileCard profile={academicProfile} />
          <CurriculumOverviewCard overview={curriculumOverview} />
        </div>

        <CoursesSection courses={courses} />

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          <CustomizeCurriculum />
          <RecommendedSection recommendation={aiRecommendation} />
        </div>
      </div>
    </AppShell>
  );
}
