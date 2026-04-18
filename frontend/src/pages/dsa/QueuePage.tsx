import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Tab = 'concept' | 'visualize' | 'code' | 'quiz';

export default function QueuePage() {
  const [activeTab, setActiveTab] = useState<Tab>('concept');
  const [queue, setQueue] = useState<number[]>([]);
  const [message, setMessage] = useState('');

  const enqueue = (val: number) => {
    if (queue.length >= 5) {
      setMessage('Queue is full!');
      return;
    }
    setQueue([...queue, val]);
    setMessage(`Enqueued ${val}`);
  };

  const dequeue = () => {
    if (queue.length === 0) {
      setMessage('Queue is empty!');
      return;
    }
    const dequeued = queue[0];
    setQueue(queue.slice(1));
    setMessage(`Dequeued ${dequeued}`);
  };

  const quizQuestions = [
    { id: 'q1', question: 'Queue follows which principle?', options: ['LIFO', 'FIFO', 'Random', 'Priority'], correct: 'FIFO' },
    { id: 'q2', question: 'What is the time complexity of enqueue?', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], correct: 'O(1)' },
    { id: 'q3', question: 'Where are elements added in a queue?', options: ['Front', 'Rear', 'Middle', 'Anywhere'], correct: 'Rear' },
    { id: 'q4', question: 'Where are elements removed from?', options: ['Rear', 'Front', 'Middle', 'Anywhere'], correct: 'Front' },
    { id: 'q5', question: 'What is a common use of queue?', options: ['Recursion', 'Breadth-first search', 'Sorting', 'Searching'], correct: 'Breadth-first search' },
  ];

  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const handleQuizSubmit = () => setQuizSubmitted(true);
  const getScore = () => quizQuestions.filter(q => quizAnswers[q.id] === q.correct).length;

  return (
    <div className="max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Queue</h1>
        <p className="text-gray-600">A linear data structure that follows FIFO (First In, First Out) principle.</p>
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
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">What is a Queue?</h2>
                  <p className="text-gray-600 leading-relaxed">
                    A queue is a linear data structure where elements are added at the rear 
                    and removed from the front. It follows the FIFO (First In, First Out) principle.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">Real-World Analogy</h2>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-700">
                      Think of a line at a ticket counter. The first person in line gets served first.
                      New people join the line at the back. This is exactly how a queue works.
                    </p>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">Queue Operations</h2>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-primary-500 mr-2">•</span>
                      <strong>enqueue(item)</strong> - Add element to rear
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-500 mr-2">•</span>
                      <strong>dequeue()</strong> - Remove element from front
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-500 mr-2">•</span>
                      <strong>front()</strong> - View front element
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-500 mr-2">•</span>
                      <strong>isEmpty()</strong> - Check if queue is empty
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
                      <tr><td className="px-4 py-2">enqueue()</td><td className="px-4 py-2 text-primary-600">O(1)</td></tr>
                      <tr><td className="px-4 py-2">dequeue()</td><td className="px-4 py-2 text-primary-600">O(1)</td></tr>
                      <tr><td className="px-4 py-2">front()</td><td className="px-4 py-2 text-primary-600">O(1)</td></tr>
                      <tr><td className="px-4 py-2">search</td><td className="px-4 py-2">O(n)</td></tr>
                    </tbody>
                  </table>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">Applications</h2>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-primary-500 mr-2">•</span>
                      Task scheduling
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-500 mr-2">•</span>
                      BFS traversal of graphs/trees
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-500 mr-2">•</span>
                     _print (spooling in operating systems</li>
                    <li className="flex items-start">
                      <span className="text-primary-500 mr-2">•</span>
                      Call center systems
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
                    id="enqueueVal"
                    placeholder="Value"
                    className="input w-24"
                  />
                  <button onClick={() => {
                    const input = document.getElementById('enqueueVal') as HTMLInputElement;
                    enqueue(parseInt(input.value) || 0);
                    input.value = '';
                  }} className="btn btn-primary">
                    Enqueue
                  </button>
                  <button onClick={dequeue} className="btn btn-secondary">
                    Dequeue
                  </button>
                </div>

                {message && (
                  <div className="text-center p-3 rounded-lg bg-primary-50 text-primary-700">
                    {message}
                  </div>
                )}

                <div className="flex justify-center">
                  <div className="flex gap-1">
                    {queue.length === 0 && (
                      <div className="w-24 h-14 border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400">
                        Empty
                      </div>
                    )}
                    {queue.map((val, idx) => (
                      <div key={idx} className="relative">
                        <div className={`w-14 h-14 flex items-center justify-center text-lg font-semibold ${
                          idx === 0 ? 'bg-green-500 text-white' : 'bg-green-100 text-green-700'
                        }`}>
                          {val}
                        </div>
                        {idx === 0 && (
                          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-xs text-green-600 font-medium">
                            FRONT
                          </div>
                        )}
                        {idx === queue.length - 1 && (
                          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-xs text-green-600 font-medium">
                            REAR
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="text-center text-sm text-gray-500">
                  Queue Size: {queue.length}/5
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
                  <h3 className="font-semibold text-gray-900 mb-3">Python (using collections.deque)</h3>
                  <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto text-sm font-mono">
{`from collections import deque

q = deque()

# enqueue
q.append(10)  # adds to rear
q.append(20)

# dequeue
front = q.popleft()  # removes from front
print(front)  # Output: 10

# front
print(q[0])  # Output: 20

# isEmpty
print(len(q) == 0)  # Output: False`}
                  </pre>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">JavaScript</h3>
                  <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto text-sm font-mono">
{`// Using array
const queue = [];

// enqueue
queue.push(10);
queue.push(20);

// dequeue
const front = queue.shift();
console.log(front);  // Output: 10

// front
console.log(queue[0]);  // Output: 20

// isEmpty
console.log(queue.length === 0);`}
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