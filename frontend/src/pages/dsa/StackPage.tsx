import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Tab = 'concept' | 'visualize' | 'code' | 'quiz';

export default function StackPage() {
  const [activeTab, setActiveTab] = useState<Tab>('concept');
  const [stack, setStack] = useState<number[]>([]);
  const [message, setMessage] = useState('');

  const push = (val: number) => {
    if (stack.length >= 5) {
      setMessage('Stack Overflow! Cannot push more elements.');
      return;
    }
    setStack([...stack, val]);
    setMessage(`Pushed ${val} to stack`);
  };

  const pop = () => {
    if (stack.length === 0) {
      setMessage('Stack Underflow! Cannot pop from empty stack.');
      return;
    }
    const popped = stack[stack.length - 1];
    setStack(stack.slice(0, -1));
    setMessage(`Popped ${popped} from stack`);
  };

  const quizQuestions = [
    { id: 'q1', question: 'What is the time complexity of push operation in a stack?', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], correct: 'O(1)' },
    { id: 'q2', question: 'Stack follows which principle?', options: ['FIFO', 'LIFO', 'Random', 'Priority'], correct: 'LIFO' },
    { id: 'q3', question: 'Which data structure uses LIFO?', options: ['Queue', 'Stack', 'Array', 'Tree'], correct: 'Stack' },
    { id: 'q4', question: 'What happens when we pop from an empty stack?', options: ['Returns null', 'Stack underflow', 'Nothing', 'Returns 0'], correct: 'Stack underflow' },
    { id: 'q5', question: 'Which operation shows the top element without removing it?', options: ['pop()', 'peek()', 'top()', 'peek() is correct'], correct: 'peek()' },
  ];

  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const handleQuizSubmit = () => setQuizSubmitted(true);
  const getScore = () => quizQuestions.filter(q => quizAnswers[q.id] === q.correct).length;

  return (
    <div className="max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Stack</h1>
        <p className="text-gray-600">A linear data structure that follows LIFO (Last In, First Out) principle.</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="border-b border-gray-200">
          <nav className="flex">
            {(['concept', 'visualize', 'code', 'quiz'] as Tab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 text-sm font-medium capitalize transition-colors ${
                  activeTab === tab
                    ? 'border-b-2 border-primary-500 text-primary-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          <AnimatePresence mode="wait">
            {activeTab === 'concept' && (
              <motion.div
                key="concept"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">What is a Stack?</h2>
                  <p className="text-gray-600 leading-relaxed">
                    A stack is a linear data structure where elements are added and removed 
                    from only one end called the TOP. It follows the LIFO (Last In, First Out) principle.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">Real-World Analogy</h2>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-700">
                      Imagine a stack of plates in a cafeteria. You add new plates on top (push) 
                      and when you need a plate, you take from the top (pop). You can't take a plate 
                      from the bottom without removing all plates above it.
                    </p>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">Stack Operations</h2>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-primary-500 mr-2">•</span>
                      <strong>push(item)</strong> - Add element to top
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-500 mr-2">•</span>
                      <strong>pop()</strong> - Remove and return top element
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-500 mr-2">•</span>
                      <strong>peek()</strong> - View top element without removing
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-500 mr-2">•</span>
                      <strong>isEmpty()</strong> - Check if stack is empty
                    </li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">Time Complexity</h2>
                  <table className="min-w-full text-sm">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-2 text-left font-medium">Operation</th>
                        <th className="px-4 py-2 text-left font-medium">Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      <tr><td className="px-4 py-2">push()</td><td className="px-4 py-2 text-primary-600">O(1)</td></tr>
                      <tr><td className="px-4 py-2">pop()</td><td className="px-4 py-2 text-primary-600">O(1)</td></tr>
                      <tr><td className="px-4 py-2">peek()</td><td className="px-4 py-2 text-primary-600">O(1)</td></tr>
                      <tr><td className="px-4 py-2">search</td><td className="px-4 py-2">O(n)</td></tr>
                    </tbody>
                  </table>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">Applications</h2>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-primary-500 mr-2">•</span>
                      Function call management (recursion)
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-500 mr-2">•</span>
                      Undo/Redo operations in editors
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-500 mr-2">•</span>
                      Expression evaluation
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-500 mr-2">•</span>
                      Browser history (back button)
                    </li>
                  </ul>
                </section>
              </motion.div>
            )}

            {activeTab === 'visualize' && (
              <motion.div
                key="visualize"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="flex justify-center gap-4">
                  <input
                    type="number"
                    id="pushVal"
                    placeholder="Value"
                    className="input w-24"
                    onKeyDown={(e) => e.key === 'Enter' && push(parseInt((e.target as HTMLInputElement).value) || 0)}
                  />
                  <button onClick={() => {
                    const input = document.getElementById('pushVal') as HTMLInputElement;
                    push(parseInt(input.value) || 0);
                    input.value = '';
                  }} className="btn btn-primary">
                    Push
                  </button>
                  <button onClick={pop} className="btn btn-secondary">
                    Pop
                  </button>
                </div>

                {message && (
                  <div className={`text-center p-3 rounded-lg ${message.includes('Overflow') ? 'bg-red-50 text-red-700' : 'bg-primary-50 text-primary-700'}`}>
                    {message}
                  </div>
                )}

                <div className="flex justify-center">
                  <div className="relative">
                    <div className="w-32 border-2 border-gray-300 border-t-0 rounded-b-lg min-h-[280px] flex flex-col-reverse">
                      {stack.map((val, idx) => (
                        <div
                          key={idx}
                          className={`h-14 flex items-center justify-center text-lg font-semibold ${
                            idx === stack.length - 1
                              ? 'bg-primary-500 text-white'
                              : 'bg-primary-100 text-primary-700'
                          }`}
                        >
                          {val}
                        </div>
                      ))}
                    </div>
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gray-800 text-white px-2 py-1 text-xs rounded">
                      TOP
                    </div>
                  </div>
                </div>

                <div className="text-center text-sm text-gray-500">
                  Stack Size: {stack.length}/5
                </div>
              </motion.div>
            )}

            {activeTab === 'code' && (
              <motion.div
                key="code"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Python (using list)</h3>
                  <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto text-sm font-mono">
{`stack = []

# push
stack.append(10)
stack.append(20)

# pop
top = stack.pop()
print(top)  # Output: 20

# peek
print(stack[-1])  # Output: 10

# isEmpty
print(len(stack) == 0)  # Output: False`}
                  </pre>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">JavaScript</h3>
                  <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto text-sm font-mono">
{`const stack = [];

// push
stack.push(10);
stack.push(20);

// pop
const top = stack.pop();
console.log(top);  // Output: 20

// peek
console.log(stack[stack.length - 1]);  // Output: 10

// isEmpty
console.log(stack.length === 0);  // Output: false`}
                  </pre>
                </div>
              </motion.div>
            )}

            {activeTab === 'quiz' && (
              <motion.div
                key="quiz"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                {quizQuestions.map((q, idx) => (
                  <div key={q.id} className="border border-gray-200 rounded-lg p-4">
                    <p className="font-medium text-gray-900 mb-3">{idx + 1}. {q.question}</p>
                    <div className="space-y-2">
                      {q.options.map((option) => (
                        <label
                          key={option}
                          className={`flex items-center p-3 rounded-lg border cursor-pointer transition-colors ${
                            quizAnswers[q.id] === option
                              ? 'border-primary-500 bg-primary-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <input
                            type="radio"
                            name={q.id}
                            value={option}
                            checked={quizAnswers[q.id] === option}
                            onChange={() => setQuizAnswers({ ...quizAnswers, [q.id]: option })}
                            disabled={quizSubmitted}
                            className="mr-3"
                          />
                          <span className="text-gray-700">{option}</span>
                        </label>
                      ))}
                    </div>
                    {quizSubmitted && (
                      <p className={`mt-2 text-sm ${
                        quizAnswers[q.id] === q.correct ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {quizAnswers[q.id] === q.correct ? 'Correct!' : `Correct: ${q.correct}`}
                      </p>
                    )}
                  </div>
                ))}

                {!quizSubmitted ? (
                  <button
                    onClick={handleQuizSubmit}
                    disabled={Object.keys(quizAnswers).length < 5}
                    className="w-full btn btn-primary py-3"
                  >
                    Submit Answers
                  </button>
                ) : (
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="text-lg font-semibold">Score: {getScore()}/5</p>
                    <button
                      onClick={() => { setQuizAnswers({}); setQuizSubmitted(false); }}
                      className="mt-2 text-primary-600 hover:text-primary-700"
                    >
                      Try Again
                    </button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}