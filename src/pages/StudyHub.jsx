import { useState, useEffect } from 'react';
import AppShell from '../components/layout/AppShell';
import StudyHubHeader from '../components/study-hub/StudyHubHeader';
import AcademicProfileCard from '../components/study-hub/AcademicProfileCard';
import CurriculumOverviewCard from '../components/study-hub/CurriculumOverviewCard';
import CoursesSection from '../components/study-hub/CoursesSection';
import CustomizeCurriculum from '../components/study-hub/CustomizeCurriculum';
import RecommendedSection from '../components/study-hub/RecommendedSection';
import { getCourses, getUser } from '../services/api';

const iconTypes = ['code', 'database', 'gear', 'network', 'math', 'oop', 'security'];

export default function StudyHub({ onNavigate }) {
  const [courses, setCourses] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [courseData, userData] = await Promise.all([
          getCourses(),
          getUser(1),
        ]);
        setCourses(courseData);
        setUser(userData);
      } catch (err) {
        console.error('Failed to load study hub:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const page = { title: 'Study Hub', subtitle: 'Your personalized academic command center.' };
  const notifications = { count: 3 };

  const academicProfile = user
    ? {
        branch: user.branch || 'Computer Science Engineering',
        semester: user.semester || '3rd Semester',
        university: 'University',
        academicYear: `${new Date().getFullYear() - 1} - ${new Date().getFullYear()}`,
      }
    : {
        branch: 'Computer Science Engineering',
        semester: '3rd Semester',
        university: 'Mumbai University',
        academicYear: '2024 - 2025',
      };

  const completed = courses.filter((c) => c.progress >= 100).length;
  const inProgress = courses.filter((c) => c.progress > 0 && c.progress < 100).length;
  const notStarted = courses.filter((c) => c.progress === 0).length;
  const overallProgress =
    courses.length > 0
      ? Math.round(courses.reduce((sum, c) => sum + c.progress, 0) / courses.length)
      : 0;

  const curriculumOverview = {
    overallProgress,
    completed,
    inProgress,
    notStarted,
  };

  const courseItems = courses.map((c, i) => ({
    id: c.id.toString(),
    iconType: iconTypes[i % iconTypes.length],
    title: c.course_name,
    code: c.course_code || '',
    progressPercent: c.progress,
    counts: { topics: 0, notes: 0, quizzes: 0 },
  }));

  const aiRecommendation = {
    title: 'Design and Analysis of Algorithms',
    tag: 'Elective',
    description: 'Boost your problem solving skills and DSA knowledge.',
  };

  return (
    <AppShell activePage="Study Hub" onNavigate={onNavigate}>
      <div className="page-padding">
        <StudyHubHeader
          title={page.title}
          subtitle={page.subtitle}
          notificationCount={notifications.count}
        />

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-5 mb-8">
          <AcademicProfileCard profile={academicProfile} />
          <CurriculumOverviewCard overview={curriculumOverview} />
        </div>

        {!loading && <CoursesSection courses={courseItems} />}

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          <CustomizeCurriculum />
          <RecommendedSection recommendation={aiRecommendation} />
        </div>
      </div>
    </AppShell>
  );
}
