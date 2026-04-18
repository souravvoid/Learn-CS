import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Tab = 'concept' | 'visualize' | 'code' | 'quiz';

export default function SortingPage() {
  const [activeTab, setActiveTab] = useState<Tab>('concept');
  const [array, setArray] = useState([64, 34, 25, 12, 22, 11, 90]);
  const [currentIdx, setCurrentIdx] = useState<number[]>([]);
  const [sortedIdx, setSortedIdx] = useState<number[]>([]);

  const bubbleSort = async () => {
    const arr = [...array];
    setSortedIdx([]);
    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        setCurrentIdx([j, j + 1]);
        await new Promise(r => setTimeout(r, 500));
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          setArray([...arr]);
        }
      }
      setSortedIdx(prev => [...prev, arr.length - i - 1]);
    }
    setSortedIdx(Array.from({ length: arr.length }, (_, i) => i));
    setCurrentIdx([]);
  };

  const quickSort = async () => {
    const arr = [...array];
    setSortedIdx([]);
    const partition = async (low: number, high: number) => {
      const pivot = arr[high];
      let i = low - 1;
      for (let j = low; j < high; j++) {
        setCurrentIdx([j, high]);
        await new Promise(r => setTimeout(r, 500));
        if (arr[j] < pivot) {
          i++;
          [arr[i], arr[j]] = [arr[j], arr[i]];
          setArray([...arr]);
        }
      }
      [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
      setArray([...arr]);
      return i + 1;
    };
    const sort = async (low: number, high: number) => {
      if (low < high) {
        const pi = await partition(low, high);
        await sort(low, pi - 1);
        await sort(pi + 1, high);
      }
    };
    await sort(0, arr.length - 1);
    setSortedIdx(Array.from({ length: arr.length }, (_, i) => i));
    setCurrentIdx([]);
  };

  const resetArray = () => {
    setArray([64, 34, 25, 12, 22, 11, 90]);
    setCurrentIdx([]);
    setSortedIdx([]);
  };

  const quizQuestions = [
    { id: 'q1', question: 'What is the average time complexity of Merge Sort?', options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'], correct: 'O(n log n)' },
    { id: 'q2', question: 'Which sorting algorithm is stable?', options: ['Quick Sort', 'Merge Sort', 'Heap Sort', 'Selection Sort'], correct: 'Merge Sort' },
    { id: 'q3', question: 'Bubble Sort is also known as:', options: ['Exchange Sort', 'Insertion Sort', 'Selection Sort', 'Comparison Sort'], correct: 'Exchange Sort' },
    { id: 'q4', question: 'Quick Sort worst-case occurs when?', options: ['Array is random', 'Pivot is largest/smallest', 'Array is sorted', 'Pivot is largest/smallest'], correct: 'Pivot is largest/smallest' },
    { id: 'q5', question: 'Which sort is in-place?', options: ['Merge Sort', 'Quick Sort', 'Counting Sort', 'Radix Sort'], correct: 'Quick Sort' },
  ];

  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const handleQuizSubmit = () => setQuizSubmitted(true);
  const getScore = () => quizQuestions.filter(q => quizAnswers[q.id] === q.correct).length;

  return (
    <div className="max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Sorting Algorithms</h1>
        <p className="text-gray-600">Techniques to arrange elements in a specific order.</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="border-b border-gray-200">
          <nav className="flex">
            {(['concept', 'visualize', 'code', 'quiz'] as Tab[]).map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 text-sm font-medium capitalize transition-colors ${
                  activeTab === tab ? 'border-b-2 border-primary-500 text-primary-600' : 'text-gray-500 hover:text-gray-700'
                }`}>
                {tab}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          <AnimatePresence mode="wait">
            {activeTab === 'concept' && (
              <motion.div key="concept" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">Bubble Sort</h2>
                  <p className="text-gray-600 leading-relaxed">
                    Repeatedly swaps adjacent elements if they are in wrong order. Simple but inefficient.
                  </p>
                  <div className="mt-2 text-sm text-gray-500">
                    Best: O(n) | Average: O(n²) | Worst: O(n²)
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">Merge Sort</h2>
                  <p className="text-gray-600 leading-relaxed">
                    Divide and conquer. Recursively divides array, sorts, then merges. Stable sort.
                  </p>
                  <div className="mt-2 text-sm text-gray-500">
                    Best: O(n log n) | Average: O(n log n) | Worst: O(n log n)
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">Quick Sort</h2>
                  <p className="text-gray-600 leading-relaxed">
                    Picks a pivot and partitions. Efficient but not stable. Worst-case with bad pivot.
                  </p>
                  <div className="mt-2 text-sm text-gray-500">
                    Best: O(n log n) | Average: O(n log n) | Worst: O(n²)
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">When to Use What?</h2>
                  <ul className="space-y-2 text-gray-600">
                    <li>• <strong>Quick Sort</strong> - General purpose, in-memory sorting</li>
                    <li>• <strong>Merge Sort</strong> - When stability matters, external sorting</li>
                    <li>• <strong>Bubble Sort</strong> - Educational, nearly sorted data</li>
                  </ul>
                </section>
              </motion.div>
            )}

            {activeTab === 'visualize' && (
              <motion.div key="visualize" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
                <div className="flex justify-center gap-3">
                  <button onClick={bubbleSort} className="btn btn-primary text-sm">Bubble Sort</button>
                  <button onClick={quickSort} className="btn btn-primary text-sm">Quick Sort</button>
                  <button onClick={resetArray} className="btn btn-secondary text-sm">Reset</button>
                </div>

                <div className="flex justify-center items-end gap-1 h-48">
                  {array.map((val, idx) => (
                    <div key={idx} className="relative">
                      <motion.div
                        animate={{ height: `${val * 0.5}px` }}
                        className={`w-8 rounded-t-md flex items-end justify-center pb-1 text-xs font-medium ${
                          sortedIdx.includes(idx)
                            ? 'bg-green-500 text-white'
                            : currentIdx.includes(idx)
                            ? 'bg-primary-500 text-white'
                            : 'bg-blue-400 text-white'
                        }`}
                      >
                        {val}
                      </motion.div>
                    </div>
                  ))}
                </div>

                <div className="text-center text-sm text-gray-500">
                  {currentIdx.length > 0 ? `Comparing indices: ${currentIdx.join(' and ')}` : sortedIdx.length === array.length ? 'Sorted!' : 'Ready to sort'}
                </div>
              </motion.div>
            )}

            {activeTab === 'code' && (
              <motion.div key="code" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Bubble Sort (Python)</h3>
                  <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 text-sm font-mono">
{`def bubble_sort(arr):
    n = len(arr)
    for i in range(n):
        for j in range(0, n-i-1):
            if arr[j] > arr[j+1]:
                arr[j], arr[j+1] = arr[j+1], arr[j]
    return arr`}
                  </pre>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Quick Sort (Python)</h3>
                  <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 text-sm font-mono">
{`def quick_sort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quick_sort(left) + middle + quick_sort(right)`}
                  </pre>
                </div>
              </motion.div>
            )}

            {activeTab === 'quiz' && (
              <motion.div key="quiz" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
                {quizQuestions.map((q, idx) => (
                  <div key={q.id} className="border border-gray-200 rounded-lg p-4">
                    <p className="font-medium text-gray-900 mb-3">{idx + 1}. {q.question}</p>
                    <div className="space-y-2">
                      {q.options.map((option) => (
                        <label key={option} className={`flex items-center p-3 rounded-lg border ${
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
                {!quizSubmitted ? <button onClick={handleQuizSubmit} disabled={Object.keys(quizAnswers).length < 5} className="w-full btn btn-primary">Submit</button>
                  : <div className="text-center p-4 bg-gray-50"><p className="text-lg font-semibold">Score: {getScore()}/5</p>
                    <button onClick={() => { setQuizAnswers({}); setQuizSubmitted(false); }} className="mt-2 text-primary-600">Try Again</button>
                  </div>}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}