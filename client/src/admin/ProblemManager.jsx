import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import './ProblemManager.css';

const ProblemManager = () => {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    status: '',
    difficulty: '',
    page: 1,
  });

  useEffect(() => {
    fetchProblems();
  }, [filters.status, filters.difficulty, filters.page]);

  const fetchProblems = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (filters.status) params.append('status', filters.status);
      if (filters.difficulty) params.append('difficulty', filters.difficulty);
      params.append('page', filters.page);
      params.append('limit', '20');

      const res = await api.get(`/admin/problems?${params}`);
      setProblems(res.data.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch problems');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (problemId, newStatus) => {
    try {
      await api.put(`/admin/problems/${problemId}/status`, { status: newStatus });
      fetchProblems();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update status');
    }
  };

  const handleDelete = async (problemId) => {
    if (!window.confirm('Are you sure you want to archive this problem?')) {
      return;
    }

    try {
      await api.delete(`/admin/problems/${problemId}`);
      fetchProblems();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete problem');
    }
  };

  if (loading) {
    return <div className="loading">Loading problems...</div>;
  }

  return (
    <div className="container">
      <div className="manager-header">
        <h1>Problem Manager</h1>
        <Link to="/admin/problems/create" className="btn btn-primary">
          Create Problem
        </Link>
      </div>

      {error && <div className="error">{error}</div>}

      <div className="filters">
        <select
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value, page: 1 })}
        >
          <option value="">All Status</option>
          <option value="draft">Draft</option>
          <option value="published">Published</option>
          <option value="archived">Archived</option>
        </select>
        <select
          value={filters.difficulty}
          onChange={(e) => setFilters({ ...filters, difficulty: e.target.value, page: 1 })}
        >
          <option value="">All Difficulties</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
      </div>

      <div className="problems-table">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Difficulty</th>
              <th>Status</th>
              <th>Acceptance Rate</th>
              <th>Submissions</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {problems.length === 0 ? (
              <tr>
                <td colSpan="6" className="no-data">
                  No problems found
                </td>
              </tr>
            ) : (
              problems.map((problem) => (
                <tr key={problem._id}>
                  <td>
                    <Link to={`/admin/problems/${problem._id}`}>
                      {problem.title}
                    </Link>
                  </td>
                  <td>
                    <span className={`difficulty difficulty-${problem.difficulty.toLowerCase()}`}>
                      {problem.difficulty}
                    </span>
                  </td>
                  <td>
                    <select
                      value={problem.status}
                      onChange={(e) => handleStatusChange(problem._id, e.target.value)}
                      className="status-select"
                    >
                      <option value="draft">Draft</option>
                      <option value="published">Published</option>
                      <option value="archived">Archived</option>
                    </select>
                  </td>
                  <td>{problem.acceptanceRate?.toFixed(1) || 0}%</td>
                  <td>{problem.totalSubmissions || 0}</td>
                  <td>
                    <div className="action-buttons">
                      <Link
                        to={`/admin/problems/${problem._id}/edit`}
                        className="btn btn-secondary btn-sm"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(problem._id)}
                        className="btn btn-danger btn-sm"
                      >
                        Archive
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProblemManager;
