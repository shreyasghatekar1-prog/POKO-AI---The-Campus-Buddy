import { useState } from 'react';
import MobileTopBar from './MobileTopBar';
import SidebarDrawer from './SidebarDrawer';
import MainSidebar from './MainSidebar';

export default function AppShell({
  children,
  activePage,
  onNavigate,
  currentUser,
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="flex h-[100dvh] w-full overflow-hidden bg-[#070913] text-white font-sans">
      <MobileTopBar title={activePage} onMenuClick={() => setSidebarOpen(true)} />

      <SidebarDrawer open={sidebarOpen} onClose={closeSidebar}>
        <MainSidebar
          activePage={activePage}
          onNavigate={onNavigate}
          onNavClick={closeSidebar}
          currentUser={currentUser}
        />
      </SidebarDrawer>

      <main className="flex-1 overflow-y-auto min-w-0 w-full pt-14 lg:pt-0">{children}</main>
    </div>
  );
}
