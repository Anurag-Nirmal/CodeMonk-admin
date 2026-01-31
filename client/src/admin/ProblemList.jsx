import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

const ProblemList = () => {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchProblems = useCallback(async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/problems');
      setProblems(res.data.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch problems');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProblems();
  }, [fetchProblems]);

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-emerald-500/10 text-emerald-400';
      case 'Medium':
        return 'bg-amber-500/10 text-amber-400';
      case 'Hard':
        return 'bg-rose-500/10 text-rose-400';
      default:
        return 'bg-gray-500/10 text-gray-400';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'published':
        return 'bg-blue-500/10 text-blue-400';
      case 'draft':
        return 'bg-gray-500/10 text-gray-400';
      case 'archived':
        return 'bg-orange-500/10 text-orange-400';
      default:
        return 'bg-gray-500/10 text-gray-400';
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-gray-400">
        Loading problems…
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Problems</h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage, edit and publish coding problems
          </p>
        </div>

        <Link
          to="/admin/problems/create"
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium shadow"
        >
          + Add Problem
        </Link>
      </div>

      {error && (
        <div className="mb-6 p-4 rounded-lg bg-red-100 text-red-700 border border-red-300">
          {error}
        </div>
      )}

      {/* Table Card */}
      <div className="bg-white rounded-xl shadow border border-gray-200 overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              {['Title', 'Status', 'Difficulty', 'Topics', 'Action'].map((h) => (
                <th
                  key={h}
                  className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y">
            {problems.map((problem) => (
              <tr
                key={problem._id}
                className="hover:bg-gray-50 transition"
              >
                <td className="px-6 py-4 font-medium text-gray-900">
                  {problem.title}
                </td>

                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                      problem.status || 'draft'
                    )}`}
                  >
                    {(problem.status || 'draft').toUpperCase()}
                  </span>
                </td>

                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(
                      problem.difficulty
                    )}`}
                  >
                    {problem.difficulty}
                  </span>
                </td>

                <td className="px-6 py-4 text-sm text-gray-500">
                  {problem.topics.join(', ')}
                </td>

                <td className="px-6 py-4">
                  <Link
                    to={`/admin/problems/${problem._id}/edit`}
                    className="text-blue-600 hover:text-blue-800 font-medium"
                  >
                    Edit →
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {problems.length === 0 && (
          <div className="py-16 text-center text-gray-400">
            No problems found
          </div>
        )}
      </div>
    </div>
  );
};

export default ProblemList;
