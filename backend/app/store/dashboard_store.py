import copy
import re
import datetime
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
        self.tasks: list[dict[str, Any]] = []
        self.goals: list[dict[str, Any]] = []
        self.load_from_db()
        self._ensure_ids()
        self.sync_todays_plan()

    def load_from_db(self) -> None:
        from app.core.database import SessionLocal
        from app.models.database_models import Task, Goal
        db = SessionLocal()
        try:
            db_tasks = db.query(Task).filter(Task.user_id == 1).all()
            self.tasks = []
            for t in db_tasks:
                self.tasks.append({
                    "id": str(t.id),
                    "title": t.title,
                    "description": t.description or "",
                    "priority": t.priority,
                    "category": t.category or "other",
                    "status": t.status,
                    "due_date": t.due_date.isoformat() if t.due_date else None
                })

            db_goals = db.query(Goal).filter(Goal.user_id == 1).all()
            self.goals = []
            for g in db_goals:
                self.goals.append({
                    "id": str(g.id),
                    "title": g.title,
                    "target_value": g.target_value,
                    "current_value": g.current_value,
                    "deadline": g.deadline.isoformat() if g.deadline else None,
                    "status": g.status or "in_progress"
                })
        except Exception as e:
            print(f"Error loading from db: {e}")
        finally:
            db.close()

    def _ensure_ids(self) -> None:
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
        self.load_from_db()
        self.sync_todays_plan()
        self.sync_study_goals()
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
            self.data["todaysPlan"]["completionPercent"] = 0
            return
        done = sum(1 for t in tasks if t["completed"])
        self.data["todaysPlan"]["completionPercent"] = round(100 * done / len(tasks))

    def toggle_task(self, task_id: str) -> dict[str, Any]:
        from app.core.database import SessionLocal
        from app.models.database_models import Task
        db = SessionLocal()
        try:
            numeric_id = task_id
            if str(task_id).startswith("task_"):
                numeric_id = str(task_id).split("_")[1]
            t = db.query(Task).filter(Task.id == int(numeric_id), Task.user_id == 1).first()
            if t:
                t.status = "pending" if t.status == "completed" else "completed"
                db.commit()
        except Exception as e:
            print(f"Error toggling task in db: {e}")
        finally:
            db.close()
            
        self.load_from_db()
        self.sync_todays_plan()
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
        from app.core.database import SessionLocal
        from app.models.database_models import Goal
        db = SessionLocal()
        try:
            first_goal = db.query(Goal).filter(Goal.user_id == 1).first()
            if first_goal:
                first_goal.current_value = min(first_goal.target_value, int(first_goal.current_value + hours))
                db.commit()
        except Exception as e:
            print(f"Error adding study hours in db: {e}")
        finally:
            db.close()
            
        self.load_from_db()
        self.sync_study_goals()
        return copy.deepcopy(self.data["studyGoal"])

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

    # ── Tasks and Goals Synced Actions ──

    def _format_time(self, iso_str: str | None) -> str:
        if not iso_str:
            return "Scheduled"
        try:
            dt = datetime.datetime.fromisoformat(iso_str.replace("Z", "+00:00"))
            return dt.strftime("%I:%M %p").lstrip("0")
        except Exception:
            return "Scheduled"

    def sync_todays_plan(self) -> None:
        # Today is June 19, 2026 (based on seeds, let's match current calendar date dynamically)
        today_date = datetime.date.today()
        # In a real app we parse. For testing / consistency, let's check matches of due_date date:
        today_tasks = []
        for t in self.tasks:
            due = t.get("due_date")
            if due:
                try:
                    dt = datetime.datetime.fromisoformat(due.replace("Z", "+00:00"))
                    if dt.date() == today_date:
                        today_tasks.append({
                            "id": t["id"],
                            "title": t["title"],
                            "time": self._format_time(due),
                            "completed": t["status"] == "completed"
                        })
                except Exception:
                    pass
        
        # Fallback: if no tasks are scheduled for exactly today (for example, server runs in a different date),
        # keep the seed tasks if they are matched
        if not today_tasks:
            # Let's count tasks with the same date part as our seeded task_1 ("2026-06-19")
            for t in self.tasks:
                due = t.get("due_date")
                if due and due.startswith("2026-06-19"):
                    today_tasks.append({
                        "id": t["id"],
                        "title": t["title"],
                        "time": self._format_time(due),
                        "completed": t["status"] == "completed"
                    })
                    
        self.data["todaysPlan"]["tasks"] = today_tasks
        self._recalc_plan_completion()

    def sync_study_goals(self) -> None:
        if self.goals:
            first_goal = self.goals[0]
            self.data["studyGoal"]["current"] = first_goal["current_value"]
            self.data["studyGoal"]["target"] = first_goal["target_value"]
            remaining = first_goal["target_value"] - first_goal["current_value"]
            if remaining <= 0:
                self.data["studyGoal"]["message"] = "Goal reached! Amazing work! 🎉"
            else:
                self.data["studyGoal"]["message"] = f"{remaining:.0f} hours to go — keep it up! 💪"

    def get_tasks(self) -> list[dict[str, Any]]:
        return self.tasks

    def add_task(self, task_data: dict[str, Any]) -> dict[str, Any]:
        task_id = f"task_{len(self.tasks) + 1}"
        new_task = {
            "id": task_id,
            "title": task_data.get("title", ""),
            "description": task_data.get("description", ""),
            "priority": task_data.get("priority", "medium"),
            "status": task_data.get("status", "pending"),
            "due_date": task_data.get("due_date"),
            "category": task_data.get("category", "other")
        }
        self.tasks.append(new_task)
        self.sync_todays_plan()
        return new_task

    def update_task(self, task_id: str, task_data: dict[str, Any]) -> dict[str, Any]:
        target = next((t for t in self.tasks if str(t["id"]) == str(task_id)), None)
        if not target:
            raise KeyError(task_id)
        for k, v in task_data.items():
            target[k] = v
        self.sync_todays_plan()
        return target

    def delete_task(self, task_id: str) -> None:
        target = next((t for t in self.tasks if str(t["id"]) == str(task_id)), None)
        if not target:
            raise KeyError(task_id)
        self.tasks.remove(target)
        self.sync_todays_plan()

    def get_goals(self) -> list[dict[str, Any]]:
        return self.goals

    def add_goal(self, goal_data: dict[str, Any]) -> dict[str, Any]:
        goal_id = f"goal_{len(self.goals) + 1}"
        new_goal = {
            "id": goal_id,
            "title": goal_data.get("title", ""),
            "target_value": int(goal_data.get("target_value", 100)),
            "current_value": int(goal_data.get("current_value", 0)),
            "deadline": goal_data.get("deadline"),
            "status": goal_data.get("status", "in_progress")
        }
        self.goals.append(new_goal)
        self.sync_study_goals()
        return new_goal

    def update_goal(self, goal_id: str, goal_data: dict[str, Any]) -> dict[str, Any]:
        target = next((g for g in self.goals if str(g["id"]) == str(goal_id)), None)
        if not target:
            raise KeyError(goal_id)
        for k, v in goal_data.items():
            if k in ["target_value", "current_value"]:
                target[k] = int(v)
            else:
                target[k] = v
        self.sync_study_goals()
        return target

    def delete_goal(self, goal_id: str) -> None:
        target = next((g for g in self.goals if str(g["id"]) == str(goal_id)), None)
        if not target:
            raise KeyError(goal_id)
        self.goals.remove(target)
        self.sync_study_goals()


dashboard_store = DashboardStore()
