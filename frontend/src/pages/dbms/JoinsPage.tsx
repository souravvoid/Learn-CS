import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Tab = 'concept' | 'visualize' | 'code' | 'quiz';

export default function JoinsPage() {
  const [activeTab, setActiveTab] = useState<Tab>('concept');
  const [joinType, setJoinType] = useState<'inner' | 'left' | 'right'>('inner');

  const quizQuestions = [
    { id: 'q1', question: 'INNER JOIN returns:', options: ['All rows from both tables', 'Only matching rows', 'All from left table', 'All from right table'], correct: 'Only matching rows' },
    { id: 'q2', question: 'LEFT JOIN includes:', options: ['Only matches', 'All left table rows', 'All right table rows', 'Nothing'], correct: 'All left table rows' },
    { id: 'q3', question: 'Which join is like OR?', options: ['INNER', 'LEFT', 'FULL OUTER', 'CROSS'], correct: 'FULL OUTER' },
    { id: 'q4', question: 'CROSS JOIN produces?', options: ['Filtered rows', 'Cartesian product', 'Joined results', 'No rows'], correct: 'Cartesian product' },
    { id: 'q5', question: 'Self-join uses?', options: ['Two different tables', 'Same table with alias', 'Three tables', 'Outer tables only'], correct: 'Same table with alias' },
  ];

  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const handleQuizSubmit = () => setQuizSubmitted(true);
  const getScore = () => quizQuestions.filter(q => quizAnswers[q.id] === q.correct).length;

  const leftData = [
    { id: 1, name: 'Alice', dept_id: 10 },
    { id: 2, name: 'Bob', dept_id: 20 },
    { id: 3, name: 'Carol', dept_id: 30 },
  ];

  const rightData = [
    { dept_id: 10, dept_name: 'Engineering' },
    { dept_id: 20, dept_name: 'Marketing' },
    { dept_id: 40, dept_name: 'Sales' },
  ];

  const innerResult = leftData.filter(l => rightData.some(r => r.dept_id === l.dept_id));
  const leftResult = leftData;
  const rightResult = rightData.filter(r => leftData.some(l => l.dept_id === r.dept_id));

  return (
    <div className="max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">SQL Joins</h1>
        <p className="text-gray-600">Joins combine data from multiple tables based on related columns.</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="border-b border-gray-200">
          <nav className="flex">
            {(['concept', 'visualize', 'code', 'quiz'] as Tab[]).map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 text-sm font-medium capitalize transition-colors ${
                  activeTab === tab ? 'border-b-2 border-accent-500 text-accent-600' : 'text-gray-500 hover:text-gray-700'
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
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">INNER JOIN</h2>
                  <p className="text-gray-600 leading-relaxed">
                    Returns rows when there is a match in both tables. This is the most common join type.
                  </p>
                  <pre className="mt-2 bg-gray-100 p-2 rounded text-sm">SELECT * FROM A INNER JOIN B ON A.id = B.a_id;</pre>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">LEFT JOIN (LEFT OUTER JOIN)</h2>
                  <p className="text-gray-600 leading-relaxed">
                    Returns all rows from the left table, and matched rows from the right table. 
                    NULL for non-matching right side.
                  </p>
                  <pre className="mt-2 bg-gray-100 p-2 rounded text-sm">SELECT * FROM A LEFT JOIN B ON A.id = B.a_id;</pre>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">RIGHT JOIN (RIGHT OUTER JOIN)</h2>
                  <p className="text-gray-600 leading-relaxed">
                    Returns all rows from the right table, and matched rows from the left table.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">FULL OUTER JOIN</h2>
                  <p className="text-gray-600 leading-relaxed">
                    Returns all rows when there is a match in either left or right table.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">When to Use What?</h2>
                  <ul className="space-y-2 text-gray-600">
                    <li>• <strong>INNER</strong> - Get only related data</li>
                    <li>• <strong>LEFT</strong> - Get all from main table, related data if available</li>
                    <li>• <strong>RIGHT</strong> - Get all from referenced table</li>
                    <li>• <strong>FULL</strong> - Union of both tables</li>
                  </ul>
                </section>
              </motion.div>
            )}

            {activeTab === 'visualize' && (
              <motion.div key="visualize" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
                <div className="flex justify-center gap-4 mb-4">
                  <button onClick={() => setJoinType('inner')} className={`btn text-sm ${joinType === 'inner' ? 'btn-primary' : 'btn-secondary'}`}>INNER</button>
                  <button onClick={() => setJoinType('left')} className={`btn text-sm ${joinType === 'left' ? 'btn-primary' : 'btn-secondary'}`}>LEFT</button>
                  <button onClick={() => setJoinType('right')} className={`btn text-sm ${joinType === 'right' ? 'btn-primary' : 'btn-secondary'}`}>RIGHT</button>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <p className="font-medium mb-2">Employees (Left)</p>
                    <table className="w-full text-sm border">
                      <thead className="bg-gray-100"><tr><th className="border p-2">id</th><th className="border p-2">name</th><th className="border p-2">dept_id</th></tr></thead>
                      <tbody>
                        {leftData.map(d => <tr key={d.id}><td className="border p-2">{d.id}</td><td className="border p-2">{d.name}</td><td className="border p-2">{d.dept_id}</td></tr>)}
                      </tbody>
                    </table>
                  </div>

                  <div className="text-center">
                    <p className="font-medium mb-2">Departments (Right)</p>
                    <table className="w-full text-sm border">
                      <thead className="bg-gray-100"><tr><th className="border p-2">dept_id</th><th className="border p-2">dept_name</th></tr></thead>
                      <tbody>
                        {rightData.map(d => <tr key={d.dept_id}><td className="border p-2">{d.dept_id}</td><td className="border p-2">{d.dept_name}</td></tr>)}
                      </tbody>
                    </table>
                  </div>

                  <div className="text-center">
                    <p className="font-medium mb-2">Result ({joinType.toUpperCase()} JOIN)</p>
                    <table className="w-full text-sm border">
                      <thead className="bg-accent-100"><tr><th className="border p-2">name</th><th className="border p-2">dept_name</th></tr></thead>
                      <tbody>
                        {joinType === 'inner' && innerResult.map(d => <tr key={d.id}><td className="border p-2">{d.name}</td><td className="border p-2">{rightData.find(r => r.dept_id === d.dept_id)?.dept_name}</td></tr>)}
                        {joinType === 'left' && leftResult.map(d => <tr key={d.id}><td className="border p-2">{d.name}</td><td className="border p-2">{rightData.find(r => r.dept_id === d.dept_id)?.dept_name || 'NULL'}</td></tr>)}
                        {joinType === 'right' && rightResult.map(d => <tr key={d.dept_id}><td className="border p-2">{leftData.find(l => l.dept_id === d.dept_id)?.name || 'NULL'}</td><td className="border p-2">{d.dept_name}</td></tr>)}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'code' && (
              <motion.div key="code" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Basic Joins</h3>
                  <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 text-sm font-mono">
{`-- INNER JOIN
SELECT e.name, d.dept_name
FROM employees e
INNER JOIN departments d ON e.dept_id = d.dept_id;

-- LEFT JOIN  
SELECT e.name, d.dept_name
FROM employees e
LEFT JOIN departments d ON e.dept_id = d.dept_id;

-- Multiple JOINs
SELECT e.name, d.dept_name, p.project_name
FROM employees e
JOIN departments d ON e.dept_id = d.dept_id
JOIN projects p ON e.emp_id = p.emp_id;`}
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
                          quizAnswers[q.id] === option ? 'border-accent-500 bg-accent-50' : 'border-gray-200'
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
                    <button onClick={() => { setQuizAnswers({}); setQuizSubmitted(false); }} className="mt-2 text-accent-600">Try Again</button>
                  </div>}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}