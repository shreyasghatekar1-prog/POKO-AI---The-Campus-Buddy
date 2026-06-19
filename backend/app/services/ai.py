import os
from typing import Any

import httpx

SYSTEM_PROMPT = (
    "You are Poko AI, a friendly college study assistant. "
    "Give clear, concise answers with examples when helpful. "
    "Use markdown-style structure with short paragraphs and bullet lists."
)


def _rule_based_reply(user_text: str, first_name: str) -> dict[str, Any]:
    lower = user_text.lower()

    if "fibonacci" in lower or ("fib" in lower and "dp" in lower):
        return {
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
                    "        dp[i] = dp[i - 1] + dp[i - 2]\n"
                    "    return dp[n]"
                ),
                "title": "Here's a tabulation approach for Fibonacci with DP:",
                "copyable": True,
                "complexity": {
                    "time": "Time Complexity: O(n)",
                    "space": "Space Complexity: O(n)",
                },
            },
        }

    if "dynamic programming" in lower or "memoization" in lower or "tabulation" in lower:
        return {
            "sender": "ai",
            "text": (
                f"Hello {first_name}! 👋\n\n"
                "Dynamic Programming breaks a problem into overlapping subproblems, "
                "solves each once, and reuses stored answers.\n\n"
                "Key idea:\n"
                "- Identify optimal substructure.\n"
                "- Choose memoization (top-down) or tabulation (bottom-up).\n"
                "- Define state transitions carefully.\n\n"
                "Classic examples: Fibonacci, knapsack, longest common subsequence, and shortest paths."
            ),
        }

    if "binary search" in lower or "time complexity" in lower:
        return {
            "sender": "ai",
            "text": (
                "Binary search runs in **O(log n)** time when the array is sorted.\n\n"
                "Each step halves the search space, so you need at most ⌊log₂ n⌋ + 1 comparisons.\n"
                "Space is **O(1)** for iterative versions and **O(log n)** for recursive versions "
                "(call stack depth)."
            ),
        }

    if "normalization" in lower or "dbms" in lower:
        return {
            "sender": "ai",
            "text": (
                "Database normalization reduces redundancy and update anomalies.\n\n"
                "- **1NF**: atomic values, no repeating groups.\n"
                "- **2NF**: 1NF + no partial dependency on a composite key.\n"
                "- **3NF**: 2NF + no transitive dependency on non-key attributes.\n"
                "- **BCNF**: every determinant is a candidate key.\n\n"
                "Pick the highest normal form that still keeps queries practical for your schema."
            ),
        }

    return {
        "sender": "ai",
        "text": (
            f"Hi {first_name}! I'm Poko AI — your study buddy.\n\n"
            f"You asked: \"{user_text.strip()}\"\n\n"
            "I can help with concepts, study plans, code snippets, and exam prep. "
            "Try asking about dynamic programming, DBMS normalization, or binary search complexity — "
            "or set `OPENAI_API_KEY` in the backend `.env` for full LLM responses."
        ),
    }


async def generate_ai_reply(user_text: str, first_name: str = "there") -> dict[str, Any]:
    api_key = os.getenv("OPENAI_API_KEY", "").strip()
    if not api_key:
        return _rule_based_reply(user_text, first_name)

    try:
        async with httpx.AsyncClient(timeout=60.0) as client:
            response = await client.post(
                "https://api.openai.com/v1/chat/completions",
                headers={
                    "Authorization": f"Bearer {api_key}",
                    "Content-Type": "application/json",
                },
                json={
                    "model": os.getenv("OPENAI_MODEL", "gpt-4o-mini"),
                    "messages": [
                        {"role": "system", "content": SYSTEM_PROMPT},
                        {"role": "user", "content": user_text},
                    ],
                    "temperature": 0.7,
                },
            )
            response.raise_for_status()
            content = response.json()["choices"][0]["message"]["content"]
            return {"sender": "ai", "text": content}
    except Exception:
        return _rule_based_reply(user_text, first_name)
