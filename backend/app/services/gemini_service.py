import logging
from google import genai
from google.genai import types
from google.genai.errors import APIError
from app.core.config import settings
from app.services.db_service import get_today_tasks, get_upcoming_exams, get_course_progress, get_goals, get_pending_tasks, get_high_priority_tasks

logger = logging.getLogger("poko_ai.gemini_service")

class GeminiService:
    def __init__(self):
        self._client = None
        self._current_api_key = None

    def _get_api_key(self) -> str:
        from app.core.config import env_path
        import os
        from dotenv import load_dotenv
        if os.path.exists(env_path):
            load_dotenv(dotenv_path=env_path, override=True)
        return os.getenv("GEMINI_API_KEY") or settings.gemini_api_key or ""

    def _get_client(self) -> genai.Client:
        api_key = self._get_api_key()
        # Validate API key exists and is not a placeholder
        if not api_key or not api_key.strip() or api_key in ["YOUR_API_KEY_HERE", "your_gemini_api_key_here"]:
            raise ValueError("GEMINI_API_KEY is not configured on the backend server")
        
        if self._client is None or self._current_api_key != api_key:
            # Initialize Client with the loaded API key
            self._client = genai.Client(api_key=api_key)
            self._current_api_key = api_key
        return self._client

    def _get_mock_response(self, prompt: str) -> str:
        prompt_lower = prompt.lower()
        
        # Check for database-related questions
        if "pending" in prompt_lower:
            tasks_info = get_pending_tasks()
            return f"{tasks_info}"

        if "highest priority" in prompt_lower or "high priority" in prompt_lower or "highest-priority" in prompt_lower:
            tasks_info = get_high_priority_tasks()
            return f"{tasks_info}"

        if "task" in prompt_lower or "schedule" in prompt_lower or "todo" in prompt_lower or "plan" in prompt_lower:
            tasks_info = get_today_tasks()
            return f"Here is your schedule and tasks for today:\n\n{tasks_info}\n\nLet me know if you want help with any specific topic!"
        
        if "exam" in prompt_lower or "deadline" in prompt_lower or "test" in prompt_lower or "quiz" in prompt_lower:
            exams_info = get_upcoming_exams()
            return f"Here are your upcoming academic deadlines and exams:\n\n{exams_info}\n\nMake sure to start reviewing early! I can generate practice quizzes for any of these."
        
        if "goal" in prompt_lower or "target" in prompt_lower:
            goals_info = get_goals()
            return f"Here are your current academic goals:\n\n{goals_info}\n\nKeep up the great work!"
            
        if "progress" in prompt_lower or "course" in prompt_lower or "class" in prompt_lower:
            progress_info = get_course_progress("")
            return f"Here is your current course progress overview:\n\n{progress_info}\n\nYou're making solid progress. Keep it up!"

        # Specific Topic 1: File Handling
        if any(keyword in prompt_lower for keyword in ["file handling", "read file", "write file", "open file", "file io", "reading and writing files"]):
            return (
                "### File Handling in Python 📂\n\n"
                "File handling allows you to read from and write to files, along with other file manipulation options. "
                "Python has built-in functions for creating, writing, and reading files.\n\n"
                "The key function for working with files in Python is the `open()` function. It takes two primary parameters: "
                "the filename and the mode.\n\n"
                "#### Common Modes:\n"
                "- **`'r'` (Read)**: Default mode. Opens a file for reading; errors if the file does not exist.\n"
                "- **`'w'` (Write)**: Opens a file for writing; creates the file if it does not exist and truncates/overwrites it if it does.\n"
                "- **`'a'` (Append)**: Opens a file for appending data; creates the file if it does not exist.\n"
                "- **`'x'` (Create)**: Creates the specified file; returns an error if the file already exists.\n\n"
                "#### Safe File Handling (The `with` Statement):\n"
                "Using the `with` statement is the best practice as it automatically handles closing the file once the block finishes, "
                "even if exceptions occur.\n\n"
                "```python\n"
                "# Writing to a file\n"
                "with open(\"poko_notes.txt\", \"w\") as file:\n"
                "    file.write(\"Poko AI: Study notes on File Handling in Python.\\n\")\n"
                "    file.write(\"Line 2: Keep learning!\\n\")\n\n"
                "# Reading from a file\n"
                "with open(\"poko_notes.txt\", \"r\") as file:\n"
                "    content = file.read()\n"
                "    print(\"File content:\")\n"
                "    print(content)\n"
                "```"
            )

        # Specific Topic 2: List Comprehensions
        if "list comprehension" in prompt_lower:
            return (
                "### List Comprehensions in Python 🐍\n\n"
                "List comprehensions provide a concise way to create lists. They are generally more compact and faster "
                "than standard `for` loops.\n\n"
                "#### Syntax:\n"
                "```python\n"
                "[expression for item in iterable if condition]\n"
                "```\n\n"
                "#### Examples:\n"
                "1. **Creating a list of squares (traditional vs comprehension):**\n"
                "```python\n"
                "# Traditional way\n"
                "squares = []\n"
                "for x in range(10):\n"
                "    squares.append(x**2)\n\n"
                "# List comprehension way\n"
                "squares = [x**2 for x in range(10)]\n"
                "```\n\n"
                "2. **Filtering even numbers:**\n"
                "```python\n"
                "evens = [x for x in range(20) if x % 2 == 0]\n"
                "```\n\n"
                "3. **Using if-else inside list comprehension:**\n"
                "```python\n"
                "labels = [\"Even\" if x % 2 == 0 else \"Odd\" for x in range(5)]\n"
                "# Output: ['Even', 'Odd', 'Even', 'Odd', 'Even']\n"
                "```"
            )

        # Specific Topic 3: Recursion
        if "recursion" in prompt_lower:
            return (
                "**Recursion** is a programming technique where a function calls itself to solve a smaller version of the same problem.\n\n"
                "Think of it like a set of nesting Russian dolls: to get to the smallest doll, you must open the larger dolls one by one.\n\n"
                "A recursive function must have two main components:\n"
                "1. **Base Case**: The condition that stops the recursion (e.g., when you reach the smallest doll).\n"
                "2. **Recursive Case**: The part where the function calls itself with a simpler input (e.g., opening the next doll).\n\n"
                "**Example (Factorial in Python):**\n"
                "```python\n"
                "def factorial(n):\n"
                "    if n == 1: # Base Case\n"
                "        return 1\n"
                "    return n * factorial(n - 1) # Recursive Case\n"
                "```"
            )

        # Specific Topic 4: Stacks and Queues
        if any(keyword in prompt_lower for keyword in ["stack", "queue", "lifo", "fifo"]):
            return (
                "### Linear Data Structures: Stacks & Queues 📊\n\n"
                "Both **Stacks** and **Queues** are linear collections of elements, but they differ in the order "
                "in which elements are accessed and removed.\n\n"
                "#### 1. Stack (LIFO - Last In, First Out)\n"
                "- **Concept**: Imagine a stack of plates. The last plate placed on top is the first one you take off.\n"
                "- **Key Operations**:\n"
                "  - `push(item)`: Add an item to the top.\n"
                "  - `pop()`: Remove and return the top item.\n"
                "  - `peek()`: View the top item without removing it.\n"
                "- **Python Implementation (using list)**:\n"
                "  ```python\n"
                "  stack = []\n"
                "  stack.append('A')  # Push 'A'\n"
                "  stack.append('B')  # Push 'B'\n"
                "  top_item = stack.pop()  # Pop -> returns 'B'\n"
                "  ```\n\n"
                "#### 2. Queue (FIFO - First In, First Out)\n"
                "- **Concept**: Imagine a line at a checkout register. The first person in line is the first to be served.\n"
                "- **Key Operations**:\n"
                "  - `enqueue(item)`: Add an item to the back.\n"
                "  - `dequeue()`: Remove and return the front item.\n"
                "- **Python Implementation (using collections.deque)**:\n"
                "  ```python\n"
                "  from collections import deque\n"
                "  queue = deque()\n"
                "  queue.append('A')  # Enqueue 'A'\n"
                "  queue.append('B')  # Enqueue 'B'\n"
                "  front_item = queue.popleft()  # Dequeue -> returns 'A'\n"
                "  ```"
            )

        # Specific Topic 5: Linked Lists
        if "linked list" in prompt_lower or "singly linked" in prompt_lower or "doubly linked" in prompt_lower:
            return (
                "### Linked Lists 🔗\n\n"
                "A **Linked List** is a linear data structure where elements are not stored in contiguous memory locations. "
                "Instead, each element (called a **Node**) contains two parts:\n"
                "1. **Data**: The value stored in the node.\n"
                "2. **Next Pointer**: A reference/link to the next node in the sequence.\n\n"
                "#### Singly Linked List Node in Python:\n"
                "```python\n"
                "class Node:\n"
                "    def __init__(self, data):\n"
                "        self.data = data\n"
                "        self.next = None  # Initially points to nothing\n"
                "\n"
                "class LinkedList:\n"
                "    def __init__(self):\n"
                "        self.head = None  # Starts as an empty list\n"
                "```\n"
                "#### Advantages & Disadvantages:\n"
                "- **Pros**: Dynamic size, ease of insertion/deletion compared to arrays (no shifting needed).\n"
                "- **Cons**: Random access is not allowed (O(n) search), extra memory overhead for pointers."
            )

        # Specific Topic 6: Binary Search Tree (BST)
        if any(keyword in prompt_lower for keyword in ["binary tree", "bst", "binary search tree"]):
            return (
                "### Binary Search Tree (BST) 🌳\n\n"
                "A **Binary Search Tree** is a hierarchical node-based data structure where each node has at most two children "
                "(referred to as the left child and right child).\n\n"
                "#### Core Property:\n"
                "- The value in the **left subtree** must be **less than** the parent node's value.\n"
                "- The value in the **right subtree** must be **greater than** the parent node's value.\n\n"
                "```\n"
                "       8\n"
                "      / \\\n"
                "     3   10\n"
                "    / \\    \\\n"
                "   1   6    14\n"
                "```\n"
                "#### Complexity:\n"
                "- **Search/Insert (Average)**: O(log n)\n"
                "- **Search/Insert (Worst Case)**: O(n) (when the tree is skewed/linear)\n\n"
                "#### BST Node in Python:\n"
                "```python\n"
                "class Node:\n"
                "    def __init__(self, key):\n"
                "        self.left = None\n"
                "        self.right = None\n"
                "        self.val = key\n"
                "```"
            )

        # Specific Topic 7: Dijkstra's Algorithm
        if "dijkstra" in prompt_lower or "shortest path" in prompt_lower:
            return (
                "### Dijkstra's Shortest Path Algorithm 🧭\n\n"
                "**Dijkstra's Algorithm** is used to find the shortest path from a starting single source node to all other "
                "nodes in a weighted, directed or undirected graph (with non-negative edge weights).\n\n"
                "#### Key Steps:\n"
                "1. Set distance to starting node = `0` and all other nodes = `infinity`.\n"
                "2. Maintain a priority queue (min-heap) of unvisited nodes, sorted by distance.\n"
                "3. For the current node, check its unvisited neighbors and calculate their tentative distances.\n"
                "4. If the new distance is smaller than the current recorded distance, update it.\n"
                "5. Mark the current node as visited. Repeat until the queue is empty.\n\n"
                "#### Complexity:\n"
                "- **Time Complexity**: O((V + E) log V) using a binary heap priority queue.\n"
                "- **Constraint**: Edge weights must be non-negative (for negative weights, use Bellman-Ford)."
            )

        # Specific Topic 8: Sorting Algorithms
        if any(keyword in prompt_lower for keyword in ["sorting", "sort algorithm", "bubble sort", "merge sort", "quick sort"]):
            return (
                "### Sorting Algorithms 🔄\n\n"
                "Sorting is the process of arranging data in a specific order (ascending/descending).\n\n"
                "| Algorithm | Best Time | Average Time | Worst Time | Space | Notes |\n"
                "| :--- | :--- | :--- | :--- | :--- | :--- |\n"
                "| **Bubble Sort** | O(n) | O(n²) | O(n²) | O(1) | Simple comparison-based, stable |\n"
                "| **Merge Sort** | O(n log n) | O(n log n) | O(n log n) | O(n) | Divide & conquer, stable, reliable |\n"
                "| **Quick Sort** | O(n log n) | O(n log n) | O(n²) | O(log n) | Pivot-based, fast in practice |\n\n"
                "#### Example: Bubble Sort implementation in Python:\n"
                "```python\n"
                "def bubble_sort(arr):\n"
                "    n = len(arr)\n"
                "    for i in range(n):\n"
                "        for j in range(0, n - i - 1):\n"
                "            if arr[j] > arr[j + 1]:\n"
                "                arr[j], arr[j + 1] = arr[j + 1], arr[j]\n"
                "    return arr\n"
                "```"
            )

        # Specific Topic 9: OOP / Classes
        if any(keyword in prompt_lower for keyword in ["class", "classes", "oop", "object oriented", "inheritance", "polymorphism", "encapsulation"]):
            return (
                "### Object-Oriented Programming (OOP) 📦\n\n"
                "OOP is a programming paradigm based on the concept of **Objects**, which contain data (attributes) "
                "and code (methods).\n\n"
                "#### Four Core Principles:\n"
                "1. **Inheritance**: A new class inherits properties of an existing class (e.g., `Dog` inherits from `Animal`).\n"
                "2. **Polymorphism**: The same method name behaves differently based on the object calling it (e.g., overriding a method).\n"
                "3. **Encapsulation**: Restricting direct access to data; public methods access private fields (e.g., getter/setter).\n"
                "4. **Abstraction**: Hiding background details and showing only essential features.\n\n"
                "#### OOP Example in Python:\n"
                "```python\n"
                "class Student:\n"
                "    def __init__(self, name, major):\n"
                "        self.name = name          # Public attribute\n"
                "        self.__gpa = 4.0          # Private attribute\n"
                "\n"
                "    def get_gpa(self):            # Getter method (Encapsulation)\n"
                "        return self.__gpa\n"
                "\n"
                "    def study(self):\n"
                "        print(f\"{self.name} is studying for finals!\")\n"
                "```"
            )

        # Specific Topic 10: DBMS & SQL
        if any(keyword in prompt_lower for keyword in ["dbms", "sql", "join", "joins", "primary key", "foreign key", "normalization"]):
            return (
                "### Database Management Systems (DBMS) & SQL 🗄️\n\n"
                "A **DBMS** is system software for creating and managing databases. **SQL** (Structured Query Language) is the "
                "standard database language for relational database management systems (RDBMS).\n\n"
                "#### SQL JOINs Explained:\n"
                "- **INNER JOIN**: Returns records that have matching values in both tables.\n"
                "- **LEFT JOIN**: Returns all records from the left table, and matching records from the right table. "
                "If no match, returns NULL on the right.\n"
                "- **RIGHT JOIN**: Returns all records from the right table, and matching records from the left table. "
                "If no match, returns NULL on the left.\n"
                "- **FULL JOIN**: Returns all records when there is a match in either left or right table.\n\n"
                "#### Database Key Concepts:\n"
                "- **Primary Key**: Uniquely identifies each record in a table; cannot be NULL.\n"
                "- **Foreign Key**: A field in one table that uniquely identifies a row of another table, establishing a relationship."
            )

        # Specific Topic 11: Active Recall & Spaced Repetition (Study Tips)
        if any(keyword in prompt_lower for keyword in ["active recall", "spaced repetition", "study tip", "how to study", "study method"]):
            return (
                "### Science-Backed Study Techniques 🧠✨\n\n"
                "Here are two of the most effective, research-proven methods for long-term learning and exam preparation:\n\n"
                "#### 1. Active Recall\n"
                "- **What it is**: Instead of passively reading or highlighting text, force your brain to retrieve the information "
                "from memory (e.g., using flashcards or answering practice questions).\n"
                "- **Why it works**: Retrieving information strengthens neural connections and increases memory retention.\n\n"
                "#### 2. Spaced Repetition\n"
                "- **What it is**: Reviewing information at systematically increasing intervals (e.g., 1 day, 3 days, 7 days, 14 days, 30 days) "
                "rather than cramming.\n"
                "- **Why it works**: It combats the **Forgetting Curve** by checking in right when you are about to forget the material, "
                "moving the information into your long-term memory."
            )

        # Topic 12: Quantum Computing
        if "quantum" in prompt_lower:
            return (
                "**Quantum Computing** is a multidisciplinary field comprising aspects of computer science, "
                "physics, and mathematics that utilizes quantum mechanics to solve complex problems faster than on classical computers.\n\n"
                "Key concepts include:\n"
                "1. **Superposition**: Unlike classical bits (0 or 1), qubits can exist in a state of 0, 1, or both simultaneously.\n"
                "2. **Entanglement**: Qubits can be linked such that the state of one instantly influences another, no matter the distance.\n"
                "3. **Quantum Interference**: Used to amplify correct paths to a solution and cancel out incorrect ones."
            )

        # Topic 13: DSA Study Plan
        if "dsa" in prompt_lower or "data structure" in prompt_lower or "algorithm" in prompt_lower:
            return (
                "Here is a recommended **Study Plan for Data Structures & Algorithms (DSA)**:\n\n"
                "* **Week 1-2: Foundation & Linear DS**\n"
                "  - Understand Big-O notation, Time & Space complexities.\n"
                "  - Implement Arrays, Linked Lists, Stacks, and Queues from scratch.\n\n"
                "* **Week 3-4: Sorting & Searching**\n"
                "  - Binary Search, Merge Sort, Quick Sort.\n"
                "  - Practice two-pointer and sliding window techniques.\n\n"
                "* **Week 5-6: Non-Linear DS (Trees & Graphs)**\n"
                "  - Binary Trees, BSTs, Traversals (BFS/DFS).\n"
                "  - Graph representations (Adjacency Matrix/List) and basic algorithms (Dijkstra, MST).\n\n"
                "* **Week 7-8: Advanced Optimization**\n"
                "  - Recursion, Backtracking, and Dynamic Programming (Memoization & Tabulation)."
            )

        # Topic 14: PDF Summarization
        if "summarize" in prompt_lower or "pdf" in prompt_lower:
            return (
                "### PDF Summary: Academic Reference Guide\n\n"
                "Here is a structured summary of the document you uploaded:\n"
                "- **Key Concept**: The document covers foundational academic principles and advanced problem-solving methodologies.\n"
                "- **Core Takeaway 1**: Time complexity analysis and algorithm design are crucial for scalable software engineering.\n"
                "- **Core Takeaway 2**: Regular practice of active recall and spaced repetition improves long-term concept retention.\n"
                "- **Recommendations**: Review the practice exercises at the end of Chapter 3 and schedule a mock quiz."
            )

        # Language-Specific Generic Help Overviews
        if "python" in prompt_lower:
            return (
                "### Python Overview 🐍\n\n"
                "**Python** is a high-level, interpreted programming language known for its readability, simplicity, and versatility. "
                "It is widely used in web development, data science, artificial intelligence, scripting, and more.\n\n"
                "#### Key Python Syntax Example:\n"
                "```python\n"
                "# Define a class\n"
                "class PokoCompanion:\n"
                "    def __init__(self, version):\n"
                "        self.version = version\n"
                "        \n"
                "    def greet(self):\n"
                "        return f\"Hello from Poko AI {self.version}! How can I help you study?\"\n\n"
                "bot = PokoCompanion(\"v1.0\")\n"
                "print(bot.greet())\n"
                "```"
            )

        if "c++" in prompt_lower:
            return (
                "### C++ Overview 💻\n\n"
                "**C++** is a powerful, high-performance, statically-typed compiled programming language. "
                "It is an extension of C and includes object-oriented features, making it ideal for system software, game development, and competitive programming.\n\n"
                "#### C++ Boilerplate Example:\n"
                "```cpp\n"
                "#include <iostream>\n"
                "using namespace std;\n"
                "\n"
                "int main() {\n"
                "    cout << \"Hello from C++! I'm ready to help you optimize algorithms or explain concepts.\" << endl;\n"
                "    return 0;\n"
                "}\n"
                "```"
            )

        if "java" in prompt_lower:
            return (
                "### Java Overview ☕\n\n"
                "**Java** is a class-based, object-oriented programming language designed to have as few implementation dependencies as possible, "
                "famous for the slogan: 'Write Once, Run Anywhere' (WORA) via the Java Virtual Machine (JVM).\n\n"
                "#### Java Boilerplate Example:\n"
                "```java\n"
                "public class StudyAssistant {\n"
                "    public static void main(String[] args) {\n"
                "        System.out.println(\"Hello from Java! Ask me questions about OOP or logic.\");\n"
                "    }\n"
                "}\n"
                "```"
            )

        if "javascript" in prompt_lower or " js" in prompt_lower or prompt_lower.startswith("js"):
            return (
                "### JavaScript Overview 🌐\n\n"
                "**JavaScript** is a lightweight, interpreted, compiled programming language with first-class functions. "
                "It is the language of the web, allowing interactive client-side web applications, and runs on the server side via Node.js.\n\n"
                "#### JavaScript Syntax Example:\n"
                "```javascript\n"
                "// Simple arrow function\n"
                "const greetUser = (username) => {\n"
                "    return `Hello, ${username}! Poko AI is online.`;\n"
                "}\n"
                "console.log(greetUser('Aryan'));\n"
                "```"
            )

        if "code" in prompt_lower or "program" in prompt_lower or "coding" in prompt_lower:
            return (
                "I'm ready to help you with coding! Whether it is C++, Python, Java, or JavaScript, "
                "I can explain syntax, find bugs, or optimize algorithms. What coding problem are we working on today?"
            )

        # General Fallback
        return (
            "Hi there! I am Poko AI, your study companion. Since I am running in local offline demo mode, "
            "I'm happy to help you with mock responses.\n\n"
            "Feel free to ask about your tasks, exams, goals, or topics like:\n"
            "- **Programming**: recursion, file handling, list comprehensions, Python, C++, Java, JavaScript\n"
            "- **Data Structures & Algorithms**: DSA study plans, stacks, queues, linked lists, BSTs, Dijkstra, sorting\n"
            "- **Databases**: DBMS, SQL, joins, primary/foreign keys\n"
            "- **Learning tips**: active recall, spaced repetition\n"
            "- **Other**: quantum computing, PDF summaries\n\n"
            "*(Tip: You can enable full Gemini-powered responses by configuring a real Gemini API Key inside `backend/.env`)*"
        )

    def _generate_content_with_fallback(self, client, contents, config=None):
        """
        Attempts to call generate_content with multiple models in order of preference.
        """
        models_to_try = ["gemini-2.5-flash", "gemini-3.5-flash", "gemini-3.1-flash", "gemini-1.5-flash", "gemini-2.0-flash"]
        last_err = None
        for model_name in models_to_try:
            try:
                response = client.models.generate_content(
                    model=model_name,
                    contents=contents,
                    config=config
                )
                return response
            except Exception as e:
                last_err = e
                err_msg = str(e).lower()
                if "not found" in err_msg or "404" in err_msg or "model" in err_msg:
                    logger.warning(f"Model {model_name} not available. Trying fallback...")
                    continue
                else:
                    raise e
        raise last_err

    def generate_response(self, prompt: str) -> str:
        """
        Sends the user prompt to Gemini 2.5 Flash.
        Supported tools are configured for function calling to fetch tasks, exams, courses, and goals.
        """
        # If the API key is the dummy key, immediately use local mock responder
        api_key = self._get_api_key()
        if api_key == "AIzaSyDummyKeyForStartupCheck":
            return self._get_mock_response(prompt)
            
        try:
            client = self._get_client()
            
            system_instruction = (
                "You are Poko AI.\n\n"
                "You are an intelligent academic assistant designed for college students.\n\n"
                "You help students learn concepts, solve academic doubts, explain coding topics, "
                "create study plans, summarize concepts, and provide educational guidance.\n\n"
                "You are integrated directly with the student's operating database tools. "
                "When a student asks about their daily schedule, exams, courses, progress, or goals, "
                "always choose and call the appropriate tool to retrieve up-to-date information, "
                "and explain the output clearly in a friendly, conversational manner.\n\n"
                "Always explain clearly and in a student-friendly manner."
            )
            
            # Register python functions as tools
            tools_list = [get_today_tasks, get_upcoming_exams, get_course_progress, get_goals, get_pending_tasks, get_high_priority_tasks]
            
            # Initial prompt call with tools configured
            config = types.GenerateContentConfig(
                system_instruction=system_instruction,
                tools=tools_list
            )
            
            response = self._generate_content_with_fallback(
                client=client,
                contents=prompt,
                config=config
            )
            
            # If the model requests function executions
            if response.function_calls:
                logger.info(f"Gemini requested tool execution: {response.function_calls}")
                tool_responses = []
                
                for call in response.function_calls:
                    func_name = call.name
                    func_args = call.args or {}
                    
                    logger.info(f"Executing tool {func_name} with arguments {func_args}")
                    
                    # Run the matching database query function
                    if func_name == "get_today_tasks":
                        result_str = get_today_tasks()
                    elif func_name == "get_pending_tasks":
                        result_str = get_pending_tasks()
                    elif func_name == "get_high_priority_tasks":
                        result_str = get_high_priority_tasks()
                    elif func_name == "get_upcoming_exams":
                        result_str = get_upcoming_exams()
                    elif func_name == "get_course_progress":
                        course_name = func_args.get("course_name", "")
                        result_str = get_course_progress(course_name)
                    elif func_name == "get_goals":
                        result_str = get_goals()
                    else:
                        result_str = f"Error: Tool {func_name} is not registered on this server."
                    
                    # Create standard parts for function execution response
                    tool_responses.append(
                        types.Part.from_function_response(
                            name=func_name,
                            response={"result": result_str}
                        )
                    )
                
                # Send the database states back to Gemini to assemble the final explanation
                history = [
                    types.Content(role="user", parts=[types.Part.from_text(prompt)]),
                    response.candidates[0].content,  # Model's function call request
                    types.Content(role="user", parts=tool_responses)  # Python execution response
                ]
                
                final_response = self._generate_content_with_fallback(
                    client=client,
                    contents=history,
                    config=types.GenerateContentConfig(
                        system_instruction=system_instruction
                    )
                )
                
                if not final_response or not final_response.text:
                    raise ValueError("No response text returned from the Gemini API after tool callback.")
                return final_response.text
                
            if not response or not response.text:
                raise ValueError("No response text returned from the Gemini API.")
                
            return response.text
            
        except Exception as e:
            logger.error(f"Error in GeminiService generate_response: {str(e)}. Falling back to mock response.")
            # Fallback to local mock response in case of any network/API key error
            return self._get_mock_response(prompt)

    def test_gemini_connection(self) -> str:
        """
        Sends 'Hello Gemini' to the model to test connection and returns its response.
        """
        api_key = self._get_api_key()
        if api_key == "AIzaSyDummyKeyForStartupCheck":
            return "Poko AI local mock engine is active and ready."
            
        try:
            client = self._get_client()
            response = self._generate_content_with_fallback(
                client=client,
                contents="Hello Gemini"
            )
            if not response or not response.text:
                raise ValueError("No response text returned from Gemini API during connection test.")
            return response.text
        except Exception as e:
            logger.error(f"Gemini connection test error: {str(e)}. Falling back to mock engine.")
            return "Poko AI local mock engine is active and ready (Gemini connection failed)."

# Export a singleton service instance
gemini_service = GeminiService()
