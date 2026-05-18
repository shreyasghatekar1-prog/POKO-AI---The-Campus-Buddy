$targetDir = ".\src"

# 1. Create Directories
$dirs = @(
    "assets",
    "components\ui",
    "components\sidebar",
    "components\center-grid",
    "components\right-panel",
    "pages",
    "mock",
    "styles"
)

foreach ($dir in $dirs) {
    New-Item -ItemType Directory -Force -Path "$targetDir\$dir" | Out-Null
}

function Create-Component {
    param([string]$Path, [string]$Name)
    $content = @"
export default function $Name() {
  return (
    <div className="$Name">
      $Name Component
    </div>
  );
}
"@
    Set-Content -Path $Path -Value $content -Encoding UTF8
}

# 2. UI Components
$uiComps = @("Button", "Card", "Input", "ProgressBar")
foreach ($comp in $uiComps) { Create-Component -Path "$targetDir\components\ui\$comp.jsx" -Name $comp }

# 3. Sidebar Components
$sidebarComps = @("Navigation", "UpgradePro", "UserProfile")
foreach ($comp in $sidebarComps) { Create-Component -Path "$targetDir\components\sidebar\$comp.jsx" -Name $comp }

# 4. Center Grid Components
$centerComps = @("HeroSearch", "Sparklines", "RecentChats", "ContinueLearning", "StudyOverview")
foreach ($comp in $centerComps) { Create-Component -Path "$targetDir\components\center-grid\$comp.jsx" -Name $comp }

# 5. Right Panel Components
$rightComps = @("TodaysPlan", "Deadlines", "StudyGoal", "QuickActions")
foreach ($comp in $rightComps) { Create-Component -Path "$targetDir\components\right-panel\$comp.jsx" -Name $comp }

# 6. Pages Components
$pages = @("Dashboard", "AIChat", "StudyHub", "TasksGoals", "Notes", "Resources", "ExamsQuizzes", "Progress", "Calendar", "Reminders", "Settings")
foreach ($page in $pages) { 
    $content = @"
export default function $page() {
  return (
    <div className="w-full h-full p-4">
      $page Page
    </div>
  );
}
"@
    Set-Content -Path "$targetDir\pages\$page.jsx" -Value $content -Encoding UTF8
}

# 7. Mock Files
Set-Content -Path "$targetDir\mock\dashboardMock.js" -Value "export const dashboardData = {};" -Encoding UTF8
Set-Content -Path "$targetDir\mock\scheduleMock.js" -Value "export const scheduleData = {};" -Encoding UTF8

# 8. Styles
$cssContent = @"
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --bg-base: #0B0F19;
    --surface-card: #151A27; 
    --primary-accent: #7C3AED;
    --primary-gradient: linear-gradient(135deg, #7C3AED 0%, #4C1D95 100%);
    --text-main: #F9FAFB;
    --text-muted: #9CA3AF;
  }
  
  body {
    background-color: var(--bg-base);
    color: var(--text-main);
    font-family: 'Inter', system-ui, -apple-system, sans-serif;
  }
}

@layer components {
  .bento-card {
    @apply bg-[#151A27] rounded-3xl p-6 border border-white/5 shadow-lg;
  }
  .accent-text-glow {
    @apply text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-600;
  }
}
"@
Set-Content -Path "$targetDir\styles\index.css" -Value $cssContent -Encoding UTF8

# 9. App.jsx
$appContent = @"
import Dashboard from './pages/Dashboard';

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-main)] flex">
      <Dashboard />
    </div>
  );
}
"@
Set-Content -Path "$targetDir\App.jsx" -Value $appContent -Encoding UTF8

# 10. main.jsx
$mainContent = @"
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
"@
Set-Content -Path "$targetDir\main.jsx" -Value $mainContent -Encoding UTF8

Write-Host "Poko AI directory structure and boilerplate initialized successfully!"
