"""Seed data mirrored from the React dashboard and chat UI."""

DASHBOARD_PAYLOAD = {
    "currentUser": {
        "name": "Aryan Verma",
        "firstName": "Aryan",
        "major": "Computer Science",
        "avatarUrl": "",
    },
    "greeting": {"subtitle": "Ready to learn something amazing today?"},
    "notifications": {"count": 3},
    "studyStreak": {
        "label": "Study Streak",
        "value": "7 Days",
        "subtitle": "Keep it up! 🔥",
        "history": [1, 2, 4, 3, 5, 4, 7],
        "chartType": "area",
    },
    "hoursStudied": {
        "label": "Hours Studied",
        "value": "12.4 hrs",
        "subtitle": "This Week",
        "history": [1, 2, 1.5, 3, 2, 4.2, 1],
        "chartType": "bar",
    },
    "topicsCovered": {
        "label": "Topics Covered",
        "value": 18,
        "subtitle": "This Week",
        "history": [10, 12, 14, 15, 16, 17, 18],
        "chartType": "area",
    },
    "quizzesTaken": {
        "label": "Quizzes Taken",
        "value": 5,
        "subtitle": "This Week",
        "history": [1, 2, 2, 3, 4, 4, 5],
        "chartType": "area",
    },
    "hero": {
        "title": "How can I help you today?",
        "subtitle": "Ask me anything about your studies, assignments, or exams.",
        "placeholder": "Ask Poko AI anything...",
        "pills": [
            "Explain Quantum Computing",
            "Study Plan for DSA",
            "Summarize this PDF",
            "Help with Code",
        ],
    },
    "recentChats": [
        {"title": "Explain dynamic programming...", "relativeTime": "2 hours ago"},
        {"title": "Difference between AI, ML...", "relativeTime": "5 hours ago"},
        {"title": "DBMS normalization types", "relativeTime": "Yesterday"},
        {"title": "OS scheduling algorithms", "relativeTime": "2 days ago"},
    ],
    "continueLearning": [
        {"name": "DSA", "topic": "Arrays & Linked Lists", "percent": 65},
        {"name": "DBMS", "topic": "Normalization", "percent": 40},
        {"name": "OS", "topic": "Process Scheduling", "percent": 30},
        {"name": "Discrete Math", "topic": "Graph Theory", "percent": 70},
    ],
    "studyOverview": {
        "distribution": [
            {"name": "DSA", "value": 35},
            {"name": "DBMS", "value": 25},
            {"name": "OS", "value": 20},
            {"name": "Others", "value": 20},
        ],
        "weeklyHours": [
            {"day": "Mon", "hours": 1.2},
            {"day": "Tue", "hours": 2.0},
            {"day": "Wed", "hours": 1.5},
            {"day": "Thu", "hours": 2.8},
            {"day": "Fri", "hours": 2.2},
            {"day": "Sat", "hours": 4.2},
            {"day": "Sun", "hours": 1.0},
        ],
        "preferredTime": [
            {"hour": "6 AM", "activity": 0.1},
            {"hour": "8 AM", "activity": 0.3},
            {"hour": "10 AM", "activity": 0.5},
            {"hour": "12 PM", "activity": 0.6},
            {"hour": "2 PM", "activity": 0.7},
            {"hour": "4 PM", "activity": 0.8},
            {"hour": "6 PM", "activity": 0.95},
            {"hour": "8 PM", "activity": 1.0},
            {"hour": "10 PM", "activity": 0.85},
            {"hour": "12 AM", "activity": 0.2},
        ],
        "highlights": {
            "mostActiveDay": "Saturday",
            "mostActiveHours": "4.2 hrs",
            "preferredWindow": "Evening, 6 PM - 10 PM",
        },
    },
    "todaysPlan": {
        "completionPercent": 65,
        "tasks": [
            {"title": "DSA - Arrays Practice", "time": "9:00 AM", "completed": True},
            {"title": "DBMS - Assignment Draft", "time": "11:00 AM", "completed": True},
            {"title": "OS - Read Chapter 4", "time": "2:00 PM", "completed": False},
            {"title": "Discrete Math - Problem Set", "time": "5:00 PM", "completed": False},
        ],
    },
    "deadlines": [
        {
            "title": "DBMS Assignment",
            "date": "May 20, 2026",
            "daysLeftLabel": "2 Days Left",
            "urgency": "red",
        },
        {
            "title": "DSA Project",
            "date": "May 23, 2026",
            "daysLeftLabel": "5 Days Left",
            "urgency": "amber",
        },
        {
            "title": "OS Quiz",
            "date": "May 25, 2026",
            "daysLeftLabel": "7 Days Left",
            "urgency": "green",
        },
    ],
    "studyGoal": {
        "current": 128,
        "target": 200,
        "message": "You're doing great! Keep pushing forward. 💪",
    },
    "attendance": {
        "overallPercent": 87,
        "subtitle": "Overall attendance this semester",
        "classesThisWeek": {"attended": 12, "total": 14},
        "classes": [
            {
                "id": "dsa",
                "name": "Data Structures & Algorithms",
                "code": "CS301",
                "schedule": "Mon, Wed · 10:00 AM",
                "percent": 92,
                "sessionsAttended": 23,
                "sessionsTotal": 25,
                "status": "present",
            },
            {
                "id": "dbms",
                "name": "Database Management Systems",
                "code": "CS302",
                "schedule": "Tue, Thu · 11:00 AM",
                "percent": 88,
                "sessionsAttended": 22,
                "sessionsTotal": 25,
                "status": "present",
            },
            {
                "id": "os",
                "name": "Operating Systems",
                "code": "CS303",
                "schedule": "Mon, Fri · 2:00 PM",
                "percent": 76,
                "sessionsAttended": 19,
                "sessionsTotal": 25,
                "status": "upcoming",
            },
            {
                "id": "discrete",
                "name": "Discrete Mathematics",
                "code": "MA201",
                "schedule": "Wed · 9:00 AM",
                "percent": 84,
                "sessionsAttended": 21,
                "sessionsTotal": 25,
                "status": "absent",
            },
        ],
    },
    "quickActions": [
        {"label": "Upload Notes", "icon": "Upload"},
        {"label": "Summarize PDF", "icon": "FileText"},
        {"label": "Generate Quiz", "icon": "HelpCircle"},
        {"label": "Flashcards", "icon": "Layers"},
        {"label": "Code Helper", "icon": "Code2"},
        {"label": "Study Planner", "icon": "CalendarDays"},
    ],
}

CHAT_USER = {
    "name": "Aryan Verma",
    "firstName": "Aryan",
    "major": "Computer Science",
    "avatarUrl": "",
}

CONVERSATIONS_SEED = {
    "dp_example": {
        "id": "dp_example",
        "title": "Explain dynamic programming with example",
        "messages": [
            {
                "id": 1,
                "sender": "user",
                "text": "Hi Poko AI, can you explain dynamic programming with a simple example?",
                "timestamp": "10:30 AM",
                "status": "sent",
            },
            {
                "id": 2,
                "sender": "ai",
                "text": (
                    "Hello Aryan! 👋\n\n"
                    "Dynamic Programming (DP) is a method for solving complex problems "
                    "by breaking them down into simpler subproblems and storing their results "
                    "to avoid redundant computations.\n\n"
                    "Key idea:\n"
                    "- Break the problem into overlapping subproblems.\n"
                    "- Solve each subproblem once.\n"
                    "- Store the results (memoization or tabulation).\n\n"
                    "Example: Fibonacci Sequence\n"
                    "Find the nth Fibonacci number.\n"
                    "Naive recursion has exponential time complexity.\n"
                    "With DP, we store the results of subproblems."
                ),
                "timestamp": "10:31 AM",
            },
            {
                "id": 3,
                "sender": "user",
                "text": "Can you show the code for fibonacci using dp?",
                "timestamp": "10:32 AM",
                "status": "received",
            },
            {
                "id": 4,
                "sender": "ai",
                "type": "code",
                "codeBlock": {
                    "language": "Python",
                    "code": (
                        "def fib(n):\n"
                        "    dp = [0] * (n + 1)\n"
                        "    dp[0] = 0\n"
                        "    dp[1] = 1\n"
                        "    for i in range(2, n + 1):\n"
                        "        dp[i] = dp[i-1] + dp[i-2]\n"
                        "    return dp[n]"
                    ),
                    "title": "Sure! Here's the code using tabulation approach:",
                    "copyable": True,
                    "complexity": {
                        "time": "Time Complexity: O(n)",
                        "space": "Space Complexity: O(n)",
                    },
                },
                "timestamp": "10:33 AM",
            },
        ],
    },
}

RECENT_CONVERSATIONS_SEED = {
    "today": [
        {"id": "dp_example", "title": "Explain dynamic programming...", "timestamp": "10:30 AM"},
        {"id": "binary_search", "title": "Time complexity of Binary Search", "timestamp": "9:15 AM"},
        {"id": "db_norm", "title": "Database Normalization", "timestamp": "8:45 AM"},
    ],
    "yesterday": [
        {"id": "os_layers", "title": "Operating System Layers", "timestamp": "Yesterday"},
        {"id": "ai_ml_dl", "title": "Difference between AI, ML and DL", "timestamp": "Yesterday"},
        {"id": "os_memory", "title": "How does memory management work?", "timestamp": "Yesterday"},
    ],
    "earlier": [
        {"id": "cpp_stl", "title": "C++ STL vectors vs lists", "timestamp": "May 20"},
        {"id": "python_comp", "title": "Python list comprehension", "timestamp": "May 19"},
        {"id": "neural_net", "title": "What is a Neural Network?", "timestamp": "May 18"},
        {"id": "coding_speed", "title": "Tips to improve coding speed", "timestamp": "May 17"},
    ],
}

DEFAULT_SUGGESTIONS = [
    "Explain with memoization",
    "Compare tabulation vs memoization",
    "More DP examples",
]
