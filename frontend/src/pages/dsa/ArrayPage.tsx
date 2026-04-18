import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Tab = 'concept' | 'visualize' | 'code' | 'quiz';

const tabs: Tab[] = ['concept', 'visualize', 'code', 'quiz'];

export default function ArrayPage() {
  const [activeTab, setActiveTab] = useState<Tab>('concept');
  const [array, setArray] = useState([12, 7, 18, 5, 9]);
  const [highlightIdx, setHighlightIdx] = useState<number | null>(null);
  const [message, setMessage] = useState('');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const handleInsert = (idx: number, val: number) => {
    const newArr = [...array];
    newArr[idx] = val;
    setArray(newArr);
    setHighlightIdx(idx);
    setMessage(`Inserted ${val} at index ${idx}`);
    setTimeout(() => setHighlightIdx(null), 1000);
  };

  const quizQuestions = [
    { id: 'q1', question: 'What is the time complexity of accessing an element in an array by index?', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], correct: 'O(1)' },
    { id: 'q2', question: 'Arrays in most languages are:', options: ['Dynamic', 'Static size', 'Linked', 'Tree-based'], correct: 'Static size' },
    { id: 'q3', question: 'What is a disadvantage of arrays?', options: ['Fast access', 'Cache friendly', 'Fixed size', 'Simple implementation'], correct: 'Fixed size' },
    { id: 'q4', question: 'Which operation is O(1) in an array?', options: ['Insertion at beginning', 'Deletion at beginning', 'Access by index', 'Search'], correct: 'Access by index' },
    { id: 'q5', question: 'Elements in an array are stored:', options: ['Randomly', 'Contiguously in memory', 'Using pointers', 'In a tree'], correct: 'Contiguously in memory' },
  ];

  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
  };

  const getScore = () => {
    return quizQuestions.filter(q => quizAnswers[q.id] === q.correct).length;
  };

  return (
    <div className="max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Arrays</h1>
        <p className="text-gray-600">A linear data structure that stores elements in contiguous memory locations.</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="border-b border-gray-200">
          <nav className="flex">
            {tabs.map((tab) => (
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
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">What is an Array?</h2>
                  <p className="text-gray-600 leading-relaxed">
                    An array is a collection of elements stored at contiguous memory locations. 
                    Each element can be accessed directly using its index, making random access very fast.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">Real-World Analogy</h2>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-700">
                      Think of a parking lot with numbered spots. Each spot (index) holds one car (element). 
                      You can directly go to spot #5 because you know the numbering scheme - no need to check spots 1-4 first.
                    </p>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">How It Works Internally</h2>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-primary-500 mr-2">•</span>
                      Elements are stored one after another in memory
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-500 mr-2">•</span>
                      Base address + (index × element_size) gives element location
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-500 mr-2">•</span>
                      This allows O(1) random access
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-500 mr-2">•</span>
                      Resizing requires allocating new memory and copying
                    </li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">Time Complexity</h2>
                  <div className="overflow-x-auto">
                    <table className="min-w-full text-sm">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-2 text-left font-medium">Operation</th>
                          <th className="px-4 py-2 text-left font-medium">Average</th>
                          <th className="px-4 py-2 text-left font-medium">Worst</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        <tr>
                          <td className="px-4 py-2">Access</td>
                          <td className="px-4 py-2 text-primary-600">O(1)</td>
                          <td className="px-4 py-2 text-primary-600">O(1)</td>
                        </tr>
                        <tr>
                          <td className="px-4 py-2">Search</td>
                          <td className="px-4 py-2">O(n)</td>
                          <td className="px-4 py-2">O(n)</td>
                        </tr>
                        <tr>
                          <td className="px-4 py-2">Insertion</td>
                          <td className="px-4 py-2">O(n)</td>
                          <td className="px-4 py-2">O(n)</td>
                        </tr>
                        <tr>
                          <td className="px-4 py-2">Deletion</td>
                          <td className="px-4 py-2">O(n)</td>
                          <td className="px-4 py-2">O(n)</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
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
                <div className="text-center mb-4">
                  <p className="text-gray-600">Click any index to insert a value</p>
                </div>

                <div className="flex justify-center gap-2 flex-wrap">
                  {array.map((val, idx) => (
                    <div key={idx} className="relative">
                      <button
                        onClick={() => {
                          const newVal = parseInt(prompt('Enter value:') || '0', 10);
                          if (!isNaN(newVal)) handleInsert(idx, newVal);
                        }}
                        className={`w-16 h-16 rounded-lg border-2 flex items-center justify-center text-lg font-semibold transition-all ${
                          highlightIdx === idx
                            ? 'border-primary-500 bg-primary-50 scale-110'
                            : 'border-gray-300 hover:border-primary-300'
                        }`}
                      >
                        {val}
                      </button>
                      <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-gray-500">
                        [{idx}]
                      </span>
                    </div>
                  ))}
                </div>

                {message && (
                  <div className="text-center p-3 bg-primary-50 rounded-lg">
                    <span className="text-primary-700">{message}</span>
                  </div>
                )}

                <div className="mt-12 bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Memory Layout</h3>
                  <div className="flex justify-center gap-1">
                    {array.map((val, idx) => (
                      <div
                        key={idx}
                        className="w-12 h-8 bg-primary-200 flex items-center justify-center text-sm text-primary-800"
                      >
                        {val}
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-center gap-1 mt-1">
                    {array.map((_, idx) => (
                      <div key={idx} className="w-12 text-center text-xs text-gray-500">
                        #{idx}
                      </div>
                    ))}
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
                  <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto text-sm">
{`# Creating an array
arr = [1, 2, 3, 4, 5]

# Accessing element by index
print(arr[0])  # Output: 1

# Update element
arr[2] = 10
print(arr)  # Output: [1, 2, 10, 4, 5]

# Array length
print(len(arr))  # Output: 5

# Iterate over array
for element in arr:
    print(element)`}
                  </pre>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">JavaScript</h3>
                  <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto text-sm">
{`// Creating an array
const arr = [1, 2, 3, 4, 5];

// Accessing element by index
console.log(arr[0]);  // Output: 1

// Update element
arr[2] = 10;
console.log(arr);  // Output: [1, 2, 10, 4, 5]

// Array length
console.log(arr.length);  // Output: 5

// Iterate over array
arr.forEach(element => {
    console.log(element);
});`}
                  </pre>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">C++</h3>
                  <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto text-sm">
{`#include <iostream>
using namespace std;

int main() {
    int arr[5] = {1, 2, 3, 4, 5};

    // Accessing element by index
    cout << arr[0] << endl;  // Output: 1

    // Update element
    arr[2] = 10;

    // Array size
    cout << sizeof(arr)/sizeof(arr[0]) << endl;  // Output: 5

    return 0;
}`}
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
                    <p className="font-medium text-gray-900 mb-3">
                      {idx + 1}. {q.question}
                    </p>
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
                        {quizAnswers[q.id] === q.correct ? '✓ Correct!' : `✗ Correct answer: ${q.correct}`}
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
                    <p className="text-lg font-semibold">
                      Score: {getScore()}/5
                    </p>
                    <button
                      onClick={() => {
                        setQuizAnswers({});
                        setQuizSubmitted(false);
                      }}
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