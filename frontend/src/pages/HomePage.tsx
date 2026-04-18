import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Master Computer Science
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Learn DSA and DBMS with clear explanations, step-by-step visualisations, 
          and hands-on practice. Built for students who want to truly understand.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-16">
        <Link to="/dsa" className="group block">
          <div className="card hover:shadow-lg transition-shadow duration-300">
            <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
              Data Structures & Algorithms
            </h2>
            <p className="text-gray-600">
              Master arrays, linked lists, stacks, queues, trees, graphs, sorting, and searching. 
              Understand how data is organized and manipulated in code.
            </p>
          </div>
        </Link>

        <Link to="/dbms" className="group block">
          <div className="card hover:shadow-lg transition-shadow duration-300">
            <div className="w-12 h-12 bg-accent-100 rounded-xl flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-accent-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2 group-hover:text-accent-600 transition-colors">
              Database Management Systems
            </h2>
            <p className="text-gray-600">
              Learn relational models, SQL, joins, normalization, indexing, and transactions. 
              Understand how databases work under the hood.
            </p>
          </div>
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
          Why Learn With Us?
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">Clear Explanations</h3>
            <p className="text-sm text-gray-600">Every concept explained simply with real-world analogies</p>
          </div>
          <div className="text-center">
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">Visual Learning</h3>
            <p className="text-sm text-gray-600">Step-by-step animations show how algorithms work</p>
          </div>
          <div className="text-center">
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">Practice & Quiz</h3>
            <p className="text-sm text-gray-600">Test your understanding with mini-quizzes</p>
          </div>
        </div>
      </div>
    </div>
  );
}