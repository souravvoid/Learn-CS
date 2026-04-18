import { Outlet, Link, useLocation } from 'react-router-dom';

interface SubjectLayoutProps {
  subject: 'dsa' | 'dbms';
  topics: { id: string; title: string }[];
}

export default function SubjectLayout({ subject, topics }: SubjectLayoutProps) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sticky top-24">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                {subject === 'dsa' ? 'Data Structures' : 'DBMS Topics'}
              </h2>
              <nav className="space-y-1">
                {topics.map((topic) => (
                  <Link
                    key={topic.id}
                    to={`/${subject}/${topic.id}`}
                    className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      location.pathname.includes(topic.id)
                        ? 'bg-primary-50 text-primary-700'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    {topic.title}
                  </Link>
                ))}
              </nav>
            </div>
          </aside>
          <main className="flex-1 min-w-0">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}