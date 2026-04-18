import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Tab = 'concept' | 'visualize' | 'code' | 'quiz';

export default function LinkedListPage() {
  const [activeTab, setActiveTab] = useState<Tab>('concept');
  const [list, setList] = useState<number[]>([10, 20, 30]);
  const [message, setMessage] = useState('');

  const insertAtStart = (val: number) => {
    setList([val, ...list]);
    setMessage(`Inserted ${val} at start`);
  };

  const insertAtEnd = (val: number) => {
    setList([...list, val]);
    setMessage(`Inserted ${val} at end`);
  };

  const deleteAtStart = () => {
    if (list.length === 0) return;
    const deleted = list[0];
    setList(list.slice(1));
    setMessage(`Deleted ${deleted} from start`);
  };

  const quizQuestions = [
    { id: 'q1', question: 'What is the time complexity of inserting at the beginning of a linked list?', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], correct: 'O(1)' },
    { id: 'q2', question: 'Linked list elements are connected by:', options: ['Indices', 'Pointers', 'Arrays', 'Hashes'], correct: 'Pointers' },
    { id: 'q3', question: 'What is a disadvantage of linked lists?', options: ['Fast insertion', 'No random access', 'Fixed size', 'Cache friendly'], correct: 'No random access' },
    { id: 'q4', question: 'Which operation is O(n) in a linked list?', options: ['Insert at start', 'Delete at start', 'Search', 'Insert at end with tail'], correct: 'Search' },
    { id: 'q5', question: 'Linked lists use what type of memory allocation?', options: ['Static', 'Dynamic', 'Fixed', 'Stack'], correct: 'Dynamic' },
  ];

  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const handleQuizSubmit = () => setQuizSubmitted(true);
  const getScore = () => quizQuestions.filter(q => quizAnswers[q.id] === q.correct).length;

  return (
    <div className="max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Linked List</h1>
        <p className="text-gray-600">A linear data structure where elements are stored in nodes, each pointing to the next.</p>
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
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">What is a Linked List?</h2>
                  <p className="text-gray-600 leading-relaxed">
                    A linked list is a linear data structure where each element (node) contains data and a pointer 
                    to the next node. Unlike arrays, elements are not stored in contiguous memory.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">Real-World Analogy</h2>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-700">
                      Think of a treasure hunt where each clue points to the next location. 
                      You need to follow the chain to find what you're looking for - you can't jump directly to the end.
                    </p>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">Types of Linked Lists</h2>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-primary-500 mr-2">•</span>
                      <strong>Singly Linked List</strong> - Each node points to next only
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-500 mr-2">•</span>
                      <strong>Doubly Linked List</strong> - Each node points to next and previous
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-500 mr-2">•</span>
                      <strong>Circular Linked List</strong> - Last node points to first
                    </li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">Time Complexity</h2>
                  <table className="min-w-full text-sm">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-2 text-left font-medium">Operation</th>
                        <th className="px-4 py-2 text-left font-medium">Singly</th>
                        <th className="px-4 py-2 text-left font-medium">Doubly</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      <tr><td className="px-4 py-2">Insert at start</td><td className="px-4 py-2 text-primary-600">O(1)</td><td className="px-4 py-2 text-primary-600">O(1)</td></tr>
                      <tr><td className="px-4 py-2">Insert at end</td><td className="px-4 py-2">O(n)*</td><td className="px-4 py-2 text-primary-600">O(1)</td></tr>
                      <tr><td className="px-4 py-2">Delete at start</td><td className="px-4 py-2 text-primary-600">O(1)</td><td className="px-4 py-2 text-primary-600">O(1)</td></tr>
                      <tr><td className="px-4 py-2">Access/Search</td><td className="px-4 py-2">O(n)</td><td className="px-4 py-2">O(n)</td></tr>
                    </tbody>
                  </table>
                  <p className="text-xs text-gray-500 mt-1">* With tail pointer</p>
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
                <div className="flex justify-center gap-2">
                  <input type="number" id="llVal" placeholder="Value" className="input w-20" />
                  <button onClick={() => {
                    const input = document.getElementById('llVal') as HTMLInputElement;
                    insertAtStart(parseInt(input.value) || 0);
                    input.value = '';
                  }} className="btn btn-primary text-sm">
                    Insert at Start
                  </button>
                  <button onClick={() => {
                    const input = document.getElementById('llVal') as HTMLInputElement;
                    insertAtEnd(parseInt(input.value) || 0);
                    input.value = '';
                  }} className="btn btn-primary text-sm">
                    Insert at End
                  </button>
                  <button onClick={deleteAtStart} className="btn btn-secondary text-sm">
                    Delete Start
                  </button>
                </div>

                {message && <div className="text-center p-3 rounded-lg bg-primary-50 text-primary-700">{message}</div>}

                <div className="flex justify-center">
                  <div className="flex items-center gap-1">
                    {list.map((val, idx) => (
                      <div key={idx} className="flex items-center">
                        <div className="w-14 h-14 flex items-center justify-center text-lg font-semibold bg-blue-100 text-blue-700 rounded">
                          {val}
                        </div>
                        {idx < list.length - 1 && (
                          <div className="w-8 h-1 bg-gray-400"></div>
                        )}
                        {idx === 0 && (
                          <div className="absolute -mt-16 text-xs text-blue-600 font-medium">HEAD</div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 text-sm">
                  <p className="font-medium mb-2">Memory Representation:</p>
                  <div className="flex flex-wrap gap-2">
                    {list.map((val, idx) => (
                      <div key={idx} className="flex gap-1">
                        <div className="bg-blue-200 px-2 py-1 text-xs">DATA: {val}</div>
                        <div className="bg-gray-300 px-2 py-1 text-xs">NEXT →</div>
                      </div>
                    ))}
                    <div className="bg-gray-300 px-2 py-1 text-xs">NULL</div>
                  </div>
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
                  <h3 className="font-semibold text-gray-900 mb-3">Python</h3>
                  <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto text-sm font-mono">
{`class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

class LinkedList:
    def __init__(self):
        self.head = None

    def append(self, data):
        new_node = Node(data)
        if not self.head:
            self.head = new_node
            return
        current = self.head
        while current.next:
            current = current.next
        current.next = new_node

    def prepend(self, data):
        new_node = Node(data)
        new_node.next = self.head
        self.head = new_node

    def delete(self, data):
        if not self.head:
            return
        if self.head.data == data:
            self.head = self.head.next
            return
        current = self.head
        while current.next:
            if current.next.data == data:
                current.next = current.next.next
                break
            current = current.next`}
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
                        <label key={option} className={`flex items-center p-3 rounded-lg border cursor-pointer ${
                          quizAnswers[q.id] === option ? 'border-primary-500 bg-primary-50' : 'border-gray-200'
                        }`}>
                          <input type="radio" name={q.id} value={option} checked={quizAnswers[q.id] === option}
                            onChange={() => setQuizAnswers({ ...quizAnswers, [q.id]: option })} disabled={quizSubmitted} className="mr-3" />
                          <span>{option}</span>
                        </label>
                      ))}
                    </div>
                    {quizSubmitted && <p className={`mt-2 text-sm ${quizAnswers[q.id] === q.correct ? 'text-green-600' : 'text-red-600'}`}>
                      {quizAnswers[q.id] === q.correct ? 'Correct!' : `Correct: ${q.correct}`}
                    </p>}
                  </div>
                ))}
                {!quizSubmitted ? (
                  <button onClick={handleQuizSubmit} disabled={Object.keys(quizAnswers).length < 5} className="w-full btn btn-primary py-3">Submit</button>
                ) : (
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="text-lg font-semibold">Score: {getScore()}/5</p>
                    <button onClick={() => { setQuizAnswers({}); setQuizSubmitted(false); }} className="mt-2 text-primary-600">Try Again</button>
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