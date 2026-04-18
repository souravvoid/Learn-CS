import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Tab = 'concept' | 'visualize' | 'code' | 'quiz';

export default function DBMSIntroPage() {
  const [activeTab, setActiveTab] = useState<Tab>('concept');

  const quizQuestions = [
    { id: 'q1', question: 'What does DBMS stand for?', options: ['Database Management System', 'Data Backup Management System', 'Database Memory System', 'Data Base Management'], correct: 'Database Management System' },
    { id: 'q2', question: 'What is a primary key?', options: ['First row', 'Unique identifier', 'Last column', 'Foreign reference'], correct: 'Unique identifier' },
    { id: 'q3', question: 'Which is NOT a type of DBMS?', options: ['Hierarchical', 'Network', ' Relational', 'Graphical'], correct: 'Graphical' },
    { id: 'q4', question: 'What is a tuple in relational DB?', options: ['Column', 'Row', 'Table', 'Database'], correct: 'Row' },
    { id: 'q5', question: 'SQL is a:', options: ['Programming language', 'Query language', 'Both query and DDL', 'Only for Oracle'], correct: 'Both query and DDL' },
  ];

  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const handleQuizSubmit = () => setQuizSubmitted(true);
  const getScore = () => quizQuestions.filter(q => quizAnswers[q.id] === q.correct).length;

  return (
    <div className="max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Introduction to DBMS</h1>
        <p className="text-gray-600">Database Management Systems store and manage data efficiently.</p>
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
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">What is DBMS?</h2>
                  <p className="text-gray-600 leading-relaxed">
                    A Database Management System (DBMS) is software that allows you to create, maintain, 
                    and manipulate databases. It provides an interface between users and the database.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">Why DBMS?</h2>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-accent-500 mr-2">•</span>
                      Data redundancy reduction
                    </li>
                    <li className="flex items-start">
                      <span className="text-accent-500 mr-2">•</span>
                      Data consistency and integrity
                    </li>
                    <li className="flex items-start">
                      <span className="text-accent-500 mr-2">•</span>
                      Concurrent access handling
                    </li>
                    <li className="flex items-start">
                      <span className="text-accent-500 mr-2">•</span>
                      Security and access control
                    </li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">Types of DBMS</h2>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-accent-500 mr-2">•</span>
                      <strong>Hierarchical</strong> - Tree structure (IBM IMS)
                    </li>
                    <li className="flex items-start">
                      <span className="text-accent-500 mr-2">•</span>
                      <strong>Network</strong> - Graph structure (CODASYL)
                    </li>
                    <li className="flex items-start">
                      <span className="text-accent-500 mr-2">•</span>
                      <strong>Relational</strong> - Tables with rows/columns (MySQL, PostgreSQL)
                    </li>
                    <li className="flex items-start">
                      <span className="text-accent-500 mr-2">•</span>
                      <strong>Object-Oriented</strong> - Objects (ObjectDB)
                    </li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">Key Terms</h2>
                  <table className="min-w-full text-sm">
                    <thead className="bg-gray-50">
                      <tr><th className="px-4 py-2 text-left font-medium">Term</th><th className="px-4 py-2 text-left font-medium">Meaning</th></tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      <tr><td className="px-4 py-2">Tuple</td><td className="px-4 py-2">A row/record</td></tr>
                      <tr><td className="px-4 py-2">Attribute</td><td className="px-4 py-2">A column/field</td></tr>
                      <tr><td className="px-4 py-2">Schema</td><td className="px-4 py-2">Database structure</td></tr>
                      <tr><td className="px-4 py-2">Instance</td><td className="px-4 py-2">Actual data</td></tr>
                    </tbody>
                  </table>
                </section>
              </motion.div>
            )}

            {activeTab === 'visualize' && (
              <motion.div key="visualize" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="font-semibold text-gray-900 mb-4 text-center">Relational Database Model</h3>
                  
                  <div className="mb-6">
                    <p className="text-sm text-gray-600 mb-2 text-center">Table: Students</p>
                    <div className="overflow-x-auto">
                      <table className="min-w-full text-sm">
                        <thead className="bg-accent-100">
                          <tr>
                            <th className="px-3 py-2 text-left">id (PK)</th>
                            <th className="px-3 py-2 text-left">name</th>
                            <th className="px-3 py-2 text-left">age</th>
                            <th className="px-3 py-2 text-left">course_id (FK)</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 bg-white">
                          <tr><td className="px-3 py-2">1</td><td className="px-3 py-2">Alice</td><td className="px-3 py-2">20</td><td className="px-3 py-2">101</td></tr>
                          <tr><td className="px-3 py-2">2</td><td className="px-3 py-2">Bob</td><td className="px-3 py-2">21</td><td className="px-3 py-2">102</td></tr>
                          <tr><td className="px-3 py-2">3</td><td className="px-3 py-2">Carol</td><td className="px-3 py-2">19</td><td className="px-3 py-2">101</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm text-gray-600 mb-2 text-center">Table: Courses</p>
                    <div className="overflow-x-auto">
                      <table className="min-w-full text-sm">
                        <thead className="bg-accent-100">
                          <tr>
                            <th className="px-3 py-2 text-left">course_id (PK)</th>
                            <th className="px-3 py-2 text-left">course_name</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 bg-white">
                          <tr><td className="px-3 py-2">101</td><td className="px-3 py-2">Computer Science</td></tr>
                          <tr><td className="px-3 py-2">102</td><td className="px-3 py-2">Mathematics</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="text-sm text-yellow-800">
                    <strong>Note:</strong> PK = Primary Key, FK = Foreign Key. The course_id in Students table references course_id in Courses table.
                  </p>
                </div>
              </motion.div>
            )}

            {activeTab === 'code' && (
              <motion.div key="code" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Create Database & Tables (SQL)</h3>
                  <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 text-sm font-mono">
{`-- Create database
CREATE DATABASE school;

-- Create courses table
CREATE TABLE courses (
    course_id INT PRIMARY KEY,
    course_name VARCHAR(100)
);

-- Create students table
CREATE TABLE students (
    id INT PRIMARY KEY,
    name VARCHAR(100),
    age INT,
    course_id INT,
    FOREIGN KEY (course_id) REFERENCES courses(course_id)
);`}
                  </pre>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Insert Data</h3>
                  <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 text-sm font-mono">
{`-- Insert courses
INSERT INTO courses VALUES (101, 'Computer Science');
INSERT INTO courses VALUES (102, 'Mathematics');

-- Insert students
INSERT INTO students VALUES (1, 'Alice', 20, 101);
INSERT INTO students VALUES (2, 'Bob', 21, 102);
INSERT INTO students VALUES (3, 'Carol', 19, 101);`}
                  </pre>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Query Data</h3>
                  <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 text-sm font-mono">
{`-- Select all students
SELECT * FROM students;

-- Select with join
SELECT s.name, c.course_name
FROM students s
JOIN courses c ON s.course_id = c.course_id;

-- Output:
-- Alice | Computer Science
-- Bob  | Mathematics
-- Carol | Computer Science`}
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