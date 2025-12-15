import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from './Header';
import Loader from './Loader';
import { getPOCListAPI, submitEmployeeAPI } from '../services/api';
import './employee.css';

const EmployeeDetails = () => {
  const [pocList, setPocList] = useState([]);
  const [form, setForm] = useState({
    empId: '',
    name: '',
    startDate: '',
    completionDate: '',
    poc: '',
    hooks: []
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const navigate = useNavigate();

  // Check if user is logged in
  useEffect(() => {
    const username = sessionStorage.getItem('username');
    if (!username) {
      navigate('/');
    }
  }, [navigate]);

  // Fetch POC list when page loads
  useEffect(() => {
    const fetchPOCList = async () => {
      setLoading(true);
      try {
        const data = await getPOCListAPI();
        setPocList(data);
      } catch (error) {
        console.error('Error fetching POC list:', error);
        alert('Failed to load POC list');
      } finally {
        setLoading(false);
      }
    };

    fetchPOCList();
  }, []);

  const handleCheckbox = (hook) => {
    const hooks = form.hooks.includes(hook)
      ? form.hooks.filter(h => h !== hook)
      : [...form.hooks, hook];
    setForm({ ...form, hooks });
  };

  const handleSubmit = async () => {
    // Validation
    if (!form.empId || !form.name) {
      alert('Please fill Emp Id and Name');
      return;
    }

    if (!form.startDate || !form.completionDate) {
      alert('Please select both Start Date and Completion Date');
      return;
    }

    if (!form.poc) {
      alert('Please select a POC');
      return;
    }

    setSubmitting(true);

    try {
      // Call API to submit form data
      const response = await submitEmployeeAPI(form);
      
      // Save to sessionStorage as per requirement
      sessionStorage.setItem('employeeData', JSON.stringify(response));
      
      alert('Employee details submitted successfully!');
      
      // Reset form
      setForm({
        empId: '',
        name: '',
        startDate: '',
        completionDate: '',
        poc: '',
        hooks: []
      });
    } catch (error) {
      console.error('Submit error:', error);
      alert('Failed to submit employee details');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="employee-page">
      <Header />
      
      <div className="employee-container">
        <h2>Employee Details</h2>

        {loading ? (
          <Loader />
        ) : (
          <>
            <div className="form-group">
              <label>Emp Id</label>
              <input
                type="text"
                placeholder="Emp Id"
                value={form.empId}
                onChange={(e) => setForm({ ...form, empId: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                placeholder="Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Start Date</label>
                <input
                  type="date"
                  value={form.startDate}
                  onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Completion Date</label>
                <input
                  type="date"
                  value={form.completionDate}
                  onChange={(e) => setForm({ ...form, completionDate: e.target.value })}
                />
              </div>
            </div>

            <div className="form-group">
              <label>POC</label>
              <select
                value={form.poc}
                onChange={(e) => setForm({ ...form, poc: e.target.value })}
              >
                <option value="">Select POC</option>
                {pocList.map((p) => (
                  <option key={p.id} value={p.name}>{p.name}</option>
                ))}
              </select>
            </div>

            <div className="checkbox-group">
              {['useEffect', 'useState', 'useMemo', 'useCallback'].map(hook => (
                <label key={hook}>
                  <input
                    type="checkbox"
                    checked={form.hooks.includes(hook)}
                    onChange={() => handleCheckbox(hook)}
                  />
                  {hook}
                </label>
              ))}
            </div>

            <button 
              onClick={handleSubmit} 
              className="submit-btn"
              disabled={submitting}
            >
              {submitting ? 'Submitting...' : 'Submit'}
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default EmployeeDetails;