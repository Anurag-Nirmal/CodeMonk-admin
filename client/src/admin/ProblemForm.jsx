import React, { useState, useCallback, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';

const ProblemForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    difficulty: 'Easy',
    status: 'draft',
    topics: [],
    constraints: [],
    timeLimit: 2000,
    memoryLimit: 256,
    sampleTestCases: [{ input: '', output: '', explanation: '' }],
    hiddenTestCases: [{ input: '', output: '' }],
  });

  useEffect(() => {
    if (isEdit) {
      const fetchProblem = async () => {
        try {
          const res = await api.get(`/admin/problems/${id}`);
          const problem = res.data.data;
          setFormData({
            title: problem.title || '',
            description: problem.description || '',
            difficulty: problem.difficulty || 'Easy',
            status: problem.status || 'draft',
            topics: problem.topics || [],
            constraints: Array.isArray(problem.constraints) ? problem.constraints : [],
            timeLimit: problem.timeLimit || 2000,
            memoryLimit: problem.memoryLimit || 256,
            sampleTestCases:
              problem.sampleTestCases?.length > 0
                ? problem.sampleTestCases
                : [{ input: '', output: '', explanation: '' }],
            hiddenTestCases:
              problem.hiddenTestCases?.length > 0
                ? problem.hiddenTestCases.map(tc => ({ input: tc.input, output: tc.output }))
                : [{ input: '', output: '' }],
          });
        } catch (err) {
          setError(err.response?.data?.message || 'Failed to fetch problem');
        } finally {
          setLoading(false);
        }
      };
      fetchProblem();
    }
  }, [id, isEdit]);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      if (isEdit) {
        await api.put(`/admin/problems/${id}`, formData);
      } else {
        await api.post('/admin/problems', formData);
      }
      navigate('/admin/problems');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save problem');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Loading problem…
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          {isEdit ? 'Edit Problem' : 'Create New Problem'}
        </h1>
        <p className="text-gray-500 mt-1">
          Define problem details, constraints and test cases
        </p>
      </div>

      {error && (
        <div className="mb-6 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-10">

        <Section title="Basic Information">
          <Input label="Title" name="title" value={formData.title} onChange={handleChange} />
          <Textarea label="Description" name="description" rows={8} value={formData.description} onChange={handleChange} />
        </Section>

        <Section title="Meta">
          <div className="grid grid-cols-2 gap-6">
            <Select label="Difficulty" name="difficulty" value={formData.difficulty} onChange={handleChange}
              options={['Easy', 'Medium', 'Hard']} />
            <Select label="Status" name="status" value={formData.status} onChange={handleChange}
              options={['draft', 'published', 'archived']} />
          </div>
        </Section>

        <Section title="Topics & Constraints">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">Topics</label>
            <div className="flex gap-2 mb-4">
              <input
                type="text"
                id="topicInput"
                placeholder="Enter topic and press Add"
                className="flex-1 rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
              <button
                type="button"
                onClick={() => {
                  const input = document.getElementById('topicInput');
                  if (input.value.trim()) {
                    setFormData(prev => ({
                      ...prev,
                      topics: [...prev.topics, input.value.trim()]
                    }));
                    input.value = '';
                  }
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
              {formData.topics.map((topic, idx) => (
                <span key={idx} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                  {topic}
                  <button
                    type="button"
                    onClick={() => setFormData(prev => ({
                      ...prev,
                      topics: prev.topics.filter((_, i) => i !== idx)
                    }))}
                    className="hover:text-blue-600 font-bold"
                  >
                    ✕
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">Constraints</label>
            <div className="flex gap-2 mb-4">
              <input
                type="text"
                id="constraintInput"
                placeholder="Enter constraint and press Add"
                className="flex-1 rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
              <button
                type="button"
                onClick={() => {
                  const input = document.getElementById('constraintInput');
                  if (input.value.trim()) {
                    setFormData(prev => ({
                      ...prev,
                      constraints: [...prev.constraints, input.value.trim()]
                    }));
                    input.value = '';
                  }
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.constraints.map((constraint, idx) => (
                <span key={idx} className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                  {constraint}
                  <button
                    type="button"
                    onClick={() => setFormData(prev => ({
                      ...prev,
                      constraints: prev.constraints.filter((_, i) => i !== idx)
                    }))}
                    className="hover:text-amber-600 font-bold"
                  >
                    ✕
                  </button>
                </span>
              ))}
            </div>
          </div>
        </Section>

        <Section title="Limits">
          <div className="grid grid-cols-2 gap-6">
            <Input type="number" label="Time Limit (ms)" name="timeLimit" value={formData.timeLimit} onChange={handleChange} />
            <Input type="number" label="Memory Limit (MB)" name="memoryLimit" value={formData.memoryLimit} onChange={handleChange} />
          </div>
        </Section>

        {/* SAMPLE TEST CASES */}
        <Section title="Sample Test Cases">
          {formData.sampleTestCases.map((tc, index) => (
            <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-4 border-b last:border-b-0">
              <Textarea
                label="Input"
                value={tc.input}
                onChange={(e) => {
                  const updated = [...formData.sampleTestCases];
                  updated[index].input = e.target.value;
                  setFormData(prev => ({ ...prev, sampleTestCases: updated }));
                }}
              />
              <Textarea
                label="Output"
                value={tc.output}
                onChange={(e) => {
                  const updated = [...formData.sampleTestCases];
                  updated[index].output = e.target.value;
                  setFormData(prev => ({ ...prev, sampleTestCases: updated }));
                }}
              />
              <div>
                <Textarea
                  label="Explanation"
                  value={tc.explanation}
                  onChange={(e) => {
                    const updated = [...formData.sampleTestCases];
                    updated[index].explanation = e.target.value;
                    setFormData(prev => ({ ...prev, sampleTestCases: updated }));
                  }}
                />
                {formData.sampleTestCases.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setFormData(prev => ({
                        ...prev,
                        sampleTestCases: prev.sampleTestCases.filter((_, i) => i !== index)
                      }))
                    }
                    className="text-red-600 text-sm hover:underline mt-2"
                  >
                    Remove Test Case
                  </button>
                )}
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={() =>
              setFormData(prev => ({
                ...prev,
                sampleTestCases: [...prev.sampleTestCases, { input: '', output: '', explanation: '' }]
              }))
            }
            className="text-blue-600 text-sm hover:underline"
          >
            + Add Sample Test Case
          </button>
        </Section>

        {/* HIDDEN TEST CASES */}
        <Section title="Hidden Test Cases">
          {formData.hiddenTestCases.map((tc, index) => (
            <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-4 border-b last:border-b-0">
              <Textarea
                label="Input"
                value={tc.input}
                onChange={(e) => {
                  const updated = [...formData.hiddenTestCases];
                  updated[index].input = e.target.value;
                  setFormData(prev => ({ ...prev, hiddenTestCases: updated }));
                }}
              />
              <div>
                <Textarea
                  label="Output"
                  value={tc.output}
                  onChange={(e) => {
                    const updated = [...formData.hiddenTestCases];
                    updated[index].output = e.target.value;
                    setFormData(prev => ({ ...prev, hiddenTestCases: updated }));
                  }}
                />
                {formData.hiddenTestCases.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setFormData(prev => ({
                        ...prev,
                        hiddenTestCases: prev.hiddenTestCases.filter((_, i) => i !== index)
                      }))
                    }
                    className="text-red-600 text-sm hover:underline mt-2"
                  >
                    Remove Test Case
                  </button>
                )}
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={() =>
              setFormData(prev => ({
                ...prev,
                hiddenTestCases: [...prev.hiddenTestCases, { input: '', output: '' }]
              }))
            }
            className="text-blue-600 text-sm hover:underline"
          >
            + Add Hidden Test Case
          </button>
        </Section>

        <div className="flex gap-4 pt-6">
          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-blue-600 px-6 py-2 text-white font-medium hover:bg-blue-700 disabled:opacity-50"
          >
            {saving ? 'Saving…' : isEdit ? 'Update Problem' : 'Create Problem'}
          </button>

          <button
            type="button"
            onClick={() => navigate('/admin/problems')}
            className="rounded-lg bg-gray-200 px-6 py-2 text-gray-700 hover:bg-gray-300"
          >
            Cancel
          </button>
        </div>

      </form>
    </div>
  );
};

/* ---------- UI Components ---------- */

const Section = ({ title, children }) => (
  <div className="rounded-xl border bg-white p-6 shadow-sm">
    <h2 className="mb-4 text-lg font-semibold text-gray-800">{title}</h2>
    <div className="space-y-4">{children}</div>
  </div>
);

const Input = ({ label, ...props }) => (
  <div>
    <label className="mb-1 block text-sm font-medium text-gray-700">{label}</label>
    <input
      {...props}
      className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
      required
    />
  </div>
);

const Textarea = ({ label, ...props }) => (
  <div>
    <label className="mb-1 block text-sm font-medium text-gray-700">{label}</label>
    <textarea
      {...props}
      className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
      required
    />
  </div>
);

const Select = ({ label, options, ...props }) => (
  <div>
    <label className="mb-1 block text-sm font-medium text-gray-700">{label}</label>
    <select
      {...props}
      className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
    >
      {options.map(o => (
        <option key={o} value={o}>{o}</option>
      ))}
    </select>
  </div>
);

export default ProblemForm;
