import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Tab = 'concept' | 'visualize' | 'code' | 'quiz';

export default function KeysPage() {
  const [activeTab, setActiveTab] = useState<Tab>('concept');

  const quizQuestions = [
    { id: 'q1', question: 'Which key uniquely identifies a row?', options: ['Foreign Key', 'Primary Key', 'Composite Key', 'Candidate Key'], correct: 'Primary Key' },
    { id: 'q2', question: 'What is a superkey?', options: ['Minimal key', 'Key with multiple attributes', 'Key that uniquely identifies a row', 'Foreign reference'], correct: 'Key that uniquely identifies a row' },
    { id: 'q3', question: 'A foreign key references:', options: ['Primary key', 'Any column', 'Every table', 'Indexes'], correct: 'Primary key' },
    { id: 'q4', question: 'Candidate keys can become:', options: ['Foreign keys', 'Primary keys', 'Composite keys', 'All of the above'], correct: 'Primary keys' },
    { id: 'q5', question: 'NULL values in primary key?', options: ['Allowed', 'Not allowed', 'Sometimes allowed', 'Depends on DB'], correct: 'Not allowed' },
  ];

  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const handleQuizSubmit = () => setQuizSubmitted(true);
  const getScore = () => quizQuestions.filter(q => quizAnswers[q.id] === q.correct).length;

  return (
    <div className="max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Keys & Constraints</h1>
        <p className="text-gray-600">Keys are fundamental to maintaining data integrity in relational databases.</p>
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
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">Primary Key (PK)</h2>
                  <p className="text-gray-600 leading-relaxed">
                    A column or set of columns that uniquely identifies each row in a table. Cannot contain NULL values.
                    Every table should have a primary key.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">Foreign Key (FK)</h2>
                  <p className="text-gray-600 leading-relaxed">
                    A column that references the primary key of another table. Establishes relationships 
                    between tables and enforces referential integrity.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">Candidate Key</h2>
                  <p className="text-gray-600 leading-relaxed">
                    Columns that could serve as primary key. One is chosen as primary key; others become unique keys.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">Composite Key</h2>
                  <p className="text-gray-600 leading-relaxed">
                    A primary key consisting of multiple columns. Used when a single column cannot uniquely identify rows.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">Other Constraints</h2>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-accent-500 mr-2">•</span>
                      <strong>UNIQUE</strong> - No duplicate values (allows NULL in some DBs)
                    </li>
                    <li className="flex items-start">
                      <span className="text-accent-500 mr-2">•</span>
                      <strong>NOT NULL</strong> - Column must have a value
                    </li>
                    <li className="flex items-start">
                      <span className="text-accent-500 mr-2">•</span>
                      <strong>CHECK</strong> - Condition must be true
                    </li>
                    <li className="flex items-start">
                      <span className="text-accent-500 mr-2">•</span>
                      <strong>DEFAULT</strong> - Value when none provided
                    </li>
                  </ul>
                </section>
              </motion.div>
            )}

            {activeTab === 'visualize' && (
              <motion.div key="visualize" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Understanding Keys Through Tables</h3>
                  
                  <div className="mb-6">
                    <p className="text-sm font-medium text-gray-700 mb-2">Employees Table</p>
                    <div className="overflow-x-auto">
                      <table className="min-w-full text-sm border">
                        <thead className="bg-accent-100">
                          <tr>
                            <th className="px-3 py-2 text-left border">emp_id (PK)</th>
                            <th className="px-3 py-2 text-left border">name</th>
                            <th className="px-3 py-2 text-left border">dept_id (FK)</th>
                            <th className="px-3 py-2 text-left border">email (UNIQUE)</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white">
                          <tr><td className="px-3 py-2 border">101</td><td className="px-3 py-2 border">John</td><td className="px-3 py-2 border">10</td><td className="px-3 py-2 border">john@company.com</td></tr>
                          <tr><td className="px-3 py-2 border">102</td><td className="px-3 py-2 border">Sarah</td><td className="px-3 py-2 border">20</td><td className="px-3 py-2 border">sarah@company.com</td></tr>
                          <tr><td className="px-3 py-2 border">103</td><td className="px-3 py-2 border">Mike</td><td className="px-3 py-2 border">10</td><td className="px-3 py-2 border">mike@company.com</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-2">Departments Table</p>
                    <div className="overflow-x-auto">
                      <table className="min-w-full text-sm border">
                        <thead className="bg-accent-100">
                          <tr>
                            <th className="px-3 py-2 text-left border">dept_id (PK)</th>
                            <th className="px-3 py-2 text-left border">dept_name</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white">
                          <tr><td className="px-3 py-2 border">10</td><td className="px-3 py-2 border">Engineering</td></tr>
                          <tr><td className="px-3 py-2 border">20</td><td className="px-3 py-2 border">Marketing</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <ul className="text-sm text-yellow-800 space-y-1">
                    <li>• emp_id (PK) - Unique employee identifier</li>
                    <li>• dept_id (FK) - Links to Departments table</li>
                    <li>• email (UNIQUE) - No duplicate emails allowed</li>
                  </ul>
                </div>
              </motion.div>
            )}

            {activeTab === 'code' && (
              <motion.div key="code" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Creating Tables with Keys & Constraints</h3>
                  <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 text-sm font-mono">
{`CREATE TABLE departments (
    dept_id INT PRIMARY KEY,
    dept_name VARCHAR(100) NOT NULL
);

CREATE TABLE employees (
    emp_id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    dept_id INT,
    email VARCHAR(100) UNIQUE,
    salary DECIMAL(10,2) DEFAULT 50000,
    CHECK (salary >= 0),
    FOREIGN KEY (dept_id) REFERENCES departments(dept_id)
);`}
                  </pre>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Composite Key Example</h3>
                  <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 text-sm font-mono">
{`CREATE TABLE project_assignments (
    project_id INT,
    emp_id INT,
    hours_assigned INT,
    PRIMARY KEY (project_id, emp_id)
);

-- project_id + emp_id together uniquely identify each row`}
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