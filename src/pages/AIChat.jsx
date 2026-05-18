import ChatSidebar from '../components/chat/ChatSidebar';
import ChatHeader from '../components/chat/ChatHeader';
import MessageBubble from '../components/chat/MessageBubble';
import SuggestionPills from '../components/chat/SuggestionPills';
import ChatInput from '../components/chat/ChatInput';

const chatState = {
  currentUser: {
    name: 'User',
    firstName: 'User',
    major: 'Major Here',
    avatarUrl: '',
  },
  notifications: { count: 3 },
  currentConversation: {
    id: 'dp_example',
    title: 'Explain dynamic programming with example',
    messages: [
      {
        id: 1,
        sender: 'user',
        text: 'Hi Poko AI, can you explain dynamic programming with a simple example?',
        timestamp: '10:30 AM',
        status: 'sent',
      },
      {
        id: 2,
        sender: 'ai',
        avatarUrl: '/poko_ai_mascot.svg',
        text:
          'Hello User! 👋\n\nDynamic Programming (DP) is a method for solving complex problems by breaking them down into simpler subproblems and storing their results to avoid redundant computations.\n\nKey idea:\n- Break the problem into overlapping subproblems.\n- Solve each subproblem once.\n- Store the results (memoization or tabulation).\n\nExample: Fibonacci Sequence\nFind the nth Fibonacci number.\nNaive recursion has exponential time complexity.\nWith DP, we store the results of subproblems.',
        timestamp: '10:31 AM',
      },
      {
        id: 3,
        sender: 'user',
        text: 'Can you show the code for fibonacci using dp?',
        timestamp: '10:32 AM',
        status: 'received',
      },
      {
        id: 4,
        sender: 'ai',
        avatarUrl: '/poko_ai_mascot.svg',
        type: 'code',
        codeBlock: {
          language: 'Python',
          code: `def fib(n):
    dp = [0] * (n + 1)
    dp[0] = 0
    dp[1] = 1
    for i in range(2, n + 1):
        dp[i] = dp[i-1] + dp[i-2]
    return dp[n]`,
          title: "Sure! Here's the code using tabulation approach:",
          copyable: true,
          complexity: {
            time: 'Time Complexity: O(n)',
            space: 'Space Complexity: O(n)',
          },
        },
        timestamp: '10:33 AM',
      },
    ],
  },
  recentConversations: {
    today: [
      {
        id: 'dp_example',
        title: 'Explain dynamic programming...',
        timestamp: '10:30 AM',
      },
      {
        id: 'binary_search',
        title: 'Time complexity of Binary Search',
        timestamp: '9:15 AM',
      },
      {
        id: 'db_norm',
        title: 'Database Normalization',
        timestamp: '8:45 AM',
      },
    ],
    yesterday: [
      {
        id: 'os_layers',
        title: 'Operating System Layers',
        timestamp: 'Yesterday',
      },
      {
        id: 'ai_ml_dl',
        title: 'Difference between AI, ML and DL',
        timestamp: 'Yesterday',
      },
      {
        id: 'os_memory',
        title: 'How does memory management work?',
        timestamp: 'Yesterday',
      },
    ],
    earlier: [
      {
        id: 'cpp_stl',
        title: 'C++ STL vectors vs lists',
        timestamp: 'May 20',
      },
      {
        id: 'python_comp',
        title: 'Python list comprehension',
        timestamp: 'May 19',
      },
      {
        id: 'neural_net',
        title: 'What is a Neural Network?',
        timestamp: 'May 18',
      },
      {
        id: 'coding_speed',
        title: 'Tips to improve coding speed',
        timestamp: 'May 17',
      },
    ],
  },
  suggestionPills: [
    'Explain with memoization',
    'Compare tabulation vs memoization',
    'More DP examples',
  ],
  inputPlaceholder: 'Ask Poko AI anything...',
};

export default function AIChat({ onNavigate }) {
  const {
    currentUser,
    notifications,
    currentConversation,
    recentConversations,
    suggestionPills,
    inputPlaceholder,
  } = chatState;

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#070913] text-white font-sans">
      <ChatSidebar
        currentUser={currentUser}
        recentConversations={recentConversations}
        activeConversationId={currentConversation.id}
        notificationCount={notifications.count}
        onNavigate={onNavigate}
      />

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <div className="flex flex-col flex-1 min-h-0 p-8">
          <ChatHeader title={currentConversation.title} />

          <div className="flex-1 overflow-y-auto min-h-0 pr-2 -mr-2">
            {currentConversation.messages.map((message) => (
              <MessageBubble
                key={message.id}
                message={message}
                firstName={currentUser.firstName}
              />
            ))}
          </div>

          <SuggestionPills suggestions={suggestionPills} />
          <ChatInput placeholder={inputPlaceholder} />
        </div>
      </main>
    </div>
  );
}
