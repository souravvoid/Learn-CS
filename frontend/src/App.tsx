import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import DSALayout from './pages/dsa/DSALayout';
import DBMSLayout from './pages/dbms/DBMSLayout';
import ArrayPage from './pages/dsa/ArrayPage';
import StackPage from './pages/dsa/StackPage';
import QueuePage from './pages/dsa/QueuePage';
import LinkedListPage from './pages/dsa/LinkedListPage';
import SortingPage from './pages/dsa/SortingPage';
import DBMSIntroPage from './pages/dbms/DBMSIntroPage';
import KeysPage from './pages/dbms/KeysPage';
import JoinsPage from './pages/dbms/JoinsPage';
import NormalizationPage from './pages/dbms/NormalizationPage';

const dsaTopics = [
  { id: 'arrays', title: 'Arrays' },
  { id: 'stack', title: 'Stack' },
  { id: 'queue', title: 'Queue' },
  { id: 'linked-list', title: 'Linked List' },
  { id: 'sorting', title: 'Sorting' },
];

const dbmsTopics = [
  { id: 'introduction', title: 'Introduction' },
  { id: 'keys', title: 'Keys & Constraints' },
  { id: 'joins', title: 'Joins' },
  { id: 'normalization', title: 'Normalization' },
];

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="dsa" element={<DSALayout topics={dsaTopics} />}>
            <Route path="arrays" element={<ArrayPage />} />
            <Route path="stack" element={<StackPage />} />
            <Route path="queue" element={<QueuePage />} />
            <Route path="linked-list" element={<LinkedListPage />} />
            <Route path="sorting" element={<SortingPage />} />
          </Route>
          <Route path="dbms" element={<DBMSLayout topics={dbmsTopics} />}>
            <Route path="introduction" element={<DBMSIntroPage />} />
            <Route path="keys" element={<KeysPage />} />
            <Route path="joins" element={<JoinsPage />} />
            <Route path="normalization" element={<NormalizationPage />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}