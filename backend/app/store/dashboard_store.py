import copy
import re
from typing import Any

from app.data.seed import DASHBOARD_PAYLOAD

STATUS_CYCLE = ["upcoming", "present", "absent"]
URGENCY_CYCLE = ["red", "amber", "green"]
METRIC_KEYS = {
    "Study Streak": "streak",
    "Hours Studied": "hours",
    "Topics Covered": "topics",
    "Quizzes Taken": "quizzes",
}
QUICK_ACTION_PROMPTS = {
    "Upload Notes": "Help me organize and summarize my study notes",
    "Summarize PDF": "Summarize this PDF for my exam prep",
    "Generate Quiz": "Generate a practice quiz for my current topic",
    "Flashcards": "Create flashcards for quick revision",
    "Code Helper": "Help me debug and understand this code",
    "Study Planner": "Build a study plan for my upcoming exams",
}


class DashboardStore:
    def __init__(self) -> None:
        self.data: dict[str, Any] = copy.deepcopy(DASHBOARD_PAYLOAD)
        self._ensure_ids()

    def _ensure_ids(self) -> None:
        for i, task in enumerate(self.data["todaysPlan"]["tasks"]):
            task.setdefault("id", f"task_{i + 1}")
        for course in self.data["continueLearning"]:
            course.setdefault("id", course["name"].lower().replace(" ", "_"))
        for i, deadline in enumerate(self.data["deadlines"]):
            deadline.setdefault("id", f"deadline_{i + 1}")
            deadline.setdefault("done", False)
        chat_links = ["dp_example", "ai_ml_dl", "db_norm", "os_layers"]
        for i, chat in enumerate(self.data["recentChats"]):
            chat.setdefault("id", f"recent_{i + 1}")
            chat.setdefault("conversationId", chat_links[i % len(chat_links)])
        self.data["studyOverview"].setdefault("activeTab", "distribution")
        self.data["studyOverview"].setdefault("focusedSubject", "DSA")

    def get(self) -> dict[str, Any]:
        return copy.deepcopy(self.data)

    def _recalc_attendance_summary(self) -> None:
        classes = self.data["attendance"]["classes"]
        total_sessions = sum(c["sessionsTotal"] for c in classes)
        attended_sessions = sum(c["sessionsAttended"] for c in classes)
        if total_sessions > 0:
            self.data["attendance"]["overallPercent"] = round(
                100 * attended_sessions / total_sessions
            )

    def cycle_class_status(self, class_id: str) -> dict[str, Any]:
        classes = self.data["attendance"]["classes"]
        target = next((c for c in classes if c["id"] == class_id), None)
        if not target:
            raise KeyError(class_id)

        old_status = target["status"]
        idx = STATUS_CYCLE.index(old_status) if old_status in STATUS_CYCLE else 0
        new_status = STATUS_CYCLE[(idx + 1) % len(STATUS_CYCLE)]
        target["status"] = new_status

        if old_status != "present" and new_status == "present":
            target["sessionsAttended"] = min(
                target["sessionsAttended"] + 1, target["sessionsTotal"]
            )
        elif old_status == "present" and new_status != "present":
            target["sessionsAttended"] = max(target["sessionsAttended"] - 1, 0)

        target["percent"] = round(
            100 * target["sessionsAttended"] / target["sessionsTotal"]
        )
        self._recalc_attendance_summary()
        return copy.deepcopy(self.data["attendance"])

    def _recalc_plan_completion(self) -> None:
        tasks = self.data["todaysPlan"]["tasks"]
        if not tasks:
            return
        done = sum(1 for t in tasks if t["completed"])
        self.data["todaysPlan"]["completionPercent"] = round(100 * done / len(tasks))

    def toggle_task(self, task_id: str) -> dict[str, Any]:
        target = next(
            (t for t in self.data["todaysPlan"]["tasks"] if t["id"] == task_id), None
        )
        if not target:
            raise KeyError(task_id)
        target["completed"] = not target["completed"]
        self._recalc_plan_completion()
        return copy.deepcopy(self.data["todaysPlan"])

    def advance_course(self, course_id: str) -> dict[str, Any]:
        target = next(
            (c for c in self.data["continueLearning"] if c["id"] == course_id), None
        )
        if not target:
            raise KeyError(course_id)
        target["percent"] = min(100, target["percent"] + 5)
        return copy.deepcopy(self.data["continueLearning"])

    def cycle_deadline(self, deadline_id: str) -> dict[str, Any]:
        target = next(
            (d for d in self.data["deadlines"] if d["id"] == deadline_id), None
        )
        if not target:
            raise KeyError(deadline_id)
        if not target.get("done"):
            idx = URGENCY_CYCLE.index(target["urgency"])
            if idx < len(URGENCY_CYCLE) - 1:
                target["urgency"] = URGENCY_CYCLE[idx + 1]
                labels = {"red": "2 Days Left", "amber": "5 Days Left", "green": "7 Days Left"}
                target["daysLeftLabel"] = labels.get(target["urgency"], "Scheduled")
            else:
                target["done"] = True
                target["daysLeftLabel"] = "Completed"
        else:
            target["done"] = False
            target["urgency"] = "red"
            target["daysLeftLabel"] = "2 Days Left"
        return copy.deepcopy(self.data["deadlines"])

    def add_study_hours(self, hours: float = 1.0) -> dict[str, Any]:
        goal = self.data["studyGoal"]
        goal["current"] = min(goal["target"], round(goal["current"] + hours, 1))
        remaining = goal["target"] - goal["current"]
        if remaining <= 0:
            goal["message"] = "Goal reached! Amazing work! 🎉"
        else:
            goal["message"] = f"{remaining:.0f} hours to go — keep it up! 💪"
        return copy.deepcopy(goal)

    def log_metric(self, metric_label: str) -> dict[str, Any]:
        key = METRIC_KEYS.get(metric_label)
        if key == "streak":
            return {"studyStreak": self.log_study_session()}
        if key == "hours":
            metric = self.data["hoursStudied"]
            metric["history"][-1] = round(metric["history"][-1] + 0.5, 1)
            val = float(str(metric["value"]).split()[0]) + 0.5
            metric["value"] = f"{val:.1f} hrs"
            metric["subtitle"] = "Logged study time"
            return {"hoursStudied": copy.deepcopy(metric)}
        if key == "topics":
            metric = self.data["topicsCovered"]
            metric["history"][-1] += 1
            metric["value"] = int(metric["value"]) + 1
            metric["subtitle"] = "New topic covered"
            return {"topicsCovered": copy.deepcopy(metric)}
        if key == "quizzes":
            metric = self.data["quizzesTaken"]
            metric["history"][-1] += 1
            metric["value"] = int(metric["value"]) + 1
            metric["subtitle"] = "Quiz completed"
            return {"quizzesTaken": copy.deepcopy(metric)}
        raise KeyError(metric_label)

    def log_study_session(self) -> dict[str, Any]:
        streak = self.data["studyStreak"]
        streak["history"][-1] = round(streak["history"][-1] + 1, 1)
        match = re.search(r"(\d+)", str(streak["value"]))
        days = int(match.group(1)) if match else 0
        streak["value"] = f"{days + 1} Days"
        streak["subtitle"] = "Session logged today! 🔥"
        return copy.deepcopy(streak)

    def clear_notifications(self) -> dict[str, Any]:
        self.data["notifications"]["count"] = 0
        return copy.deepcopy(self.data["notifications"])

    def set_study_overview(self, tab: str | None = None, subject: str | None = None) -> dict[str, Any]:
        overview = self.data["studyOverview"]
        if tab in ("distribution", "weekly", "preferred"):
            overview["activeTab"] = tab
        if subject:
            overview["focusedSubject"] = subject
        return copy.deepcopy(overview)

    def run_quick_action(self, label: str) -> dict[str, Any]:
        prompt = QUICK_ACTION_PROMPTS.get(label, f"Help me with: {label}")
        return {"toast": f"{label} ready — opening Chat with AI", "chatPrompt": prompt}


dashboard_store = DashboardStore()
