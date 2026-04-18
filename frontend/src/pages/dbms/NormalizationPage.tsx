import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Tab = 'concept' | 'visualize' | 'code' | 'quiz';

export default function NormalizationPage() {
  const [activeTab, setActiveTab] = useState<Tab>('concept');
  const [step, setStep] = useState(0);

  const quizQuestions = [
    { id: 'q1', question: 'What is the main goal of normalization?', options: ['Faster queries', 'Reduce data redundancy', 'More tables', 'Simpler queries'], correct: 'Reduce data redundancy' },
    { id: 'q2', question: '1NF requires:', options: ['No duplicate rows', 'No repeating groups', 'Atomic values', 'No redundancy'], correct: 'Atomic values' },
    { id: 'q3', question: '2NF eliminates:', options: ['Partial dependencies', 'Transitive dependencies', 'All dependencies', 'Joins'], correct: 'Partial dependencies' },
    { id: 'q4', question: '3NF eliminates:', options: ['Partial dependencies', 'Transitive dependencies', 'Duplicate data', 'NULL values'], correct: 'Transitive dependencies' },
    { id: 'q5', question: 'BCNF is stricter form of:', options: ['1NF', '2NF', '3NF', '4NF'], correct: '3NF' },
  ];

  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const handleQuizSubmit = () => setQuizSubmitted(true);
  const getScore = () => quizQuestions.filter(q => quizAnswers[q.id] === q.correct).length;

  return (
    <div className="max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Database Normalization</h1>
        <p className="text-gray-600">The process of organizing data to reduce redundancy and improve integrity.</p>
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
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">What is Normalization?</h2>
                  <p className="text-gray-600 leading-relaxed">
                    Normalization is organizing data into tables to eliminate redundancy and ensure data integrity.
                    It follows progressive normal forms (NF).
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">First Normal Form (1NF)</h2>
                  <ul className="text-gray-600 space-y-1">
                    <li>• Each column has atomic (indivisible) values</li>
                    <li>• Each column contains only one value</li>
                    <li>• Each row is unique</li>
                    <li>• No repeating groups</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">Second Normal Form (2NF)</h2>
                  <ul className="text-gray-600 space-y-1">
                    <li>• Must be in 1NF</li>
                    <li>• No partial dependencies</li>
                    <li>• Non-key columns depend on entire primary key</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">Third Normal Form (3NF)</h2>
                  <ul className="text-gray-600 space-y-1">
                    <li>• Must be in 2NF</li>
                    <li>• No transitive dependencies</li>
                    <li>• Non-key columns depend only on primary key</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">Boyce-Codd Normal Form (BCNF)</h2>
                  <ul className="text-gray-600 space-y-1">
                    <li>• Must be in 3NF</li>
                    <li>• For every dependency X → Y, X is a superkey</li>
                    <li>• Stricter than 3NF</li>
                  </ul>
                </section>
              </motion.div>
            )}

            {activeTab === 'visualize' && (
              <motion.div key="visualize" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="font-semibold text-gray-900 mb-4 text-center">Normalization Process</h3>
                  
                  {step === 0 && (
                    <div>
                      <p className="font-medium mb-2">Unnormalized Table (Problems!)</p>
                      <table className="w-full text-sm border">
                        <thead className="bg-red-100"><tr><th className="border p-2">student_id</th><th className="border p-2">name</th><th className="border p-2">courses</th><th className="border p-2">instructor</th></tr></thead>
                        <tbody className="bg-white">
                          <tr><td className="border p-2">1</td><td className="border p-2">Alice</td><td className="border p-2">Math, Physics</td><td className="border p-2">Prof. Smith</td></tr>
                          <tr><td className="border p-2">2</td><td className="border p-2">Bob</td><td className="border p-2">Chemistry</td><td className="border p-2">Prof. Jones</td></tr>
                        </tbody>
                      </table>
                      <p className="text-red-600 text-sm mt-2">Problems: Repeated data, multiple values in courses</p>
                    </div>
                  )}

                  {step === 1 && (
                    <div>
                      <p className="font-medium mb-2">After 1NF (Atomic Values)</p>
                      <table className="w-full text-sm border">
                        <thead className="bg-yellow-100"><tr><th className="border p-2">student_id</th><th className="border p-2">name</th><th className="border p-2">course</th><th className="border p-2">instructor</th></tr></thead>
                        <tbody className="bg-white">
                          <tr><td className="border p-2">1</td><td className="border p-2">Alice</td><td className="border p-2">Math</td><td className="border p-2">Prof. Smith</td></tr>
                          <tr><td className="border p-2">1</td><td className="border p-2">Alice</td><td className="border p-2">Physics</td><td className="border p-2">Prof. Smith</td></tr>
                          <tr><td className="border p-2">2</td><td className="border p-2">Bob</td><td className="border p-2">Chemistry</td><td className="border p-2">Prof. Jones</td></tr>
                        </tbody>
                      </table>
                      <p className="text-yellow-600 text-sm mt-2">Still redundant: instructor repeats for same course</p>
                    </div>
                  )}

                  {step === 2 && (
                    <div>
                      <p className="font-medium mb-2">After 2NF (Remove Partial Dependencies)</p>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm mb-1">Students</p>
                          <table className="w-full text-sm border">
                            <thead className="bg-green-100"><tr><th className="border p-2">student_id</th><th className="border p-2">name</th></tr></thead>
                            <tbody className="bg-white">
                              <tr><td className="border p-2">1</td><td className="border p-2">Alice</td></tr>
                              <tr><td className="border p-2">2</td><td className="border p-2">Bob</td></tr>
                            </tbody>
                          </table>
                        </div>
                        <div>
                          <p className="text-sm mb-1">Enrollments (PK: student_id, course)</p>
                          <table className="w-full text-sm border">
                            <thead className="bg-green-100"><tr><th className="border p-2">student_id</th><th className="border p-2">course</th></tr></thead>
                            <tbody className="bg-white">
                              <tr><td className="border p-2">1</td><td className="border p-2">Math</td></tr>
                              <tr><td className="border p-2">1</td><td className="border p-2">Physics</td></tr>
                              <tr><td className="border p-2">2</td><td className="border p-2">Chemistry</td></tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  )}

                  {step >= 3 && (
                    <div>
                      <p className="font-medium mb-2">After 3NF (Remove Transitive Dependencies)</p>
                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <p className="text-sm mb-1">Students</p>
                          <table className="w-full text-sm border">
                            <thead className="bg-green-100"><tr><th className="border p-2">student_id</th><th className="border p-2">name</th></tr></thead>
                            <tbody className="bg-white">
                              <tr><td className="border p-2">1</td><td className="border p-2">Alice</td></tr>
                              <tr><td className="border p-2">2</td><td className="border p-2">Bob</td></tr>
                            </tbody>
                          </table>
                        </div>
                        <div>
                          <p className="text-sm mb-1">Courses</p>
                          <table className="w-full text-sm border">
                            <thead className="bg-green-100"><tr><th className="border p-2">course</th><th className="border p-2">instructor</th></tr></thead>
                            <tbody className="bg-white">
                              <tr><td className="border p-2">Math</td><td className="border p-2">Prof. Smith</td></tr>
                              <tr><td className="border p-2">Physics</td><td className="border p-2">Prof. Smith</td></tr>
                              <tr><td className="border p-2">Chemistry</td><td className="border p-2">Prof. Jones</td></tr>
                            </tbody>
                          </table>
                        </div>
                        <div>
                          <p className="text-sm mb-1">Enrollments</p>
                          <table className="w-full text-sm border">
                            <thead className="bg-green-100"><tr><th className="border p-2">student_id</th><th className="border p-2">course</th></tr></thead>
                            <tbody className="bg-white">
                              <tr><td className="border p-2">1</td><td className="border p-2">Math</td></tr>
                              <tr><td className="border p-2">1</td><td className="border p-2">Physics</td></tr>
                              <tr><td className="border p-2">2</td><td className="border p-2">Chemistry</td></tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex justify-center gap-2">
                  <button onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0} className="btn btn-secondary">Previous</button>
                  <span className="flex items-center px-4 text-sm">Step {step}: {['Unnormalized', '1NF', '2NF', '3NF'][step]}</span>
                  <button onClick={() => setStep(Math.min(3, step + 1))} disabled={step === 3} className="btn btn-secondary">Next</button>
                </div>
              </motion.div>
            )}

            {activeTab === 'code' && (
              <motion.div key="code" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Creating Normalized Tables</h3>
                  <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 text-sm font-mono">
{`-- Students table
CREATE TABLE students (
    student_id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);

-- Courses table
CREATE TABLE courses (
    course_name VARCHAR(100) PRIMARY KEY,
    instructor VARCHAR(100) NOT NULL
);

-- Enrollments (junction table)
CREATE TABLE enrollments (
    student_id INT,
    course_name VARCHAR(100),
    PRIMARY KEY (student_id, course_name),
    FOREIGN KEY (student_id) REFERENCES students(student_id),
    FOREIGN KEY (course_name) REFERENCES courses(course_name)
);`}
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