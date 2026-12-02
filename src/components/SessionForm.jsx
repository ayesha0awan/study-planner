// Name: Your Name | RegNo: Your-Reg-No
import { useState, useRef } from 'react';
import { ApiError } from '../api/client.js';

const SUBJECTS = ['Web Engineering', 'Database Systems', 'Operating Systems', 'Software Engineering', 'Artificial Intelligence'];

export default function SessionForm({ initial, onSubmit, submitLabel }) {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);
  const topicRef = useRef(null);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  }

  function validate() {
    const err = {};
    if (!form.subject || form.subject.trim().length < 2) {
      err.subject = 'Please select a subject';
    }
    if (!form.topic || form.topic.trim().length < 3) {
      err.topic = 'Topic must be at least 3 characters';
    }
    const m = Number(form.minutes);
    if (!Number.isInteger(m) || m < 10 || m > 240) {
      err.minutes = 'Duration must be a whole number between 10 and 240 minutes';
    }
    if (!['low', 'medium', 'high'].includes(form.priority)) {
      err.priority = 'Select a valid priority';
    }
    return err;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage('');
    const err = validate();
    setErrors(err);

    if (Object.keys(err).length > 0) {
      topicRef.current?.focus();
      return;
    }

    setSaving(true);
    try {
      await onSubmit({
        ...form,
        minutes: Number(form.minutes),
        done: Boolean(form.done),
      });
    } catch (e2) {
      if (e2 instanceof ApiError) {
        setErrors(e2.errors);
        setMessage(e2.message);
      } else {
        setMessage('Something went wrong');
      }
      setSaving(false);
    }
  }

  return (
    <form className="box" onSubmit={handleSubmit} noValidate>
      {message && <div className="status error">{message}</div>}

      <label htmlFor="subject">Subject</label>
      <select
        id="subject"
        name="subject"
        value={form.subject}
        onChange={handleChange}
        className={errors.subject ? 'bad' : ''}
      >
        <option value="">-- Select Subject --</option>
        {SUBJECTS.map((sub) => (
          <option key={sub} value={sub}>{sub}</option>
        ))}
      </select>
      {errors.subject && <p className="err">{errors.subject}</p>}

      <label htmlFor="topic">Study Topic</label>
      <input
        id="topic"
        type="text"
        name="topic"
        ref={topicRef}
        value={form.topic}
        onChange={handleChange}
        className={errors.topic ? 'bad' : ''}
      />
      {errors.topic && <p className="err">{errors.topic}</p>}

      <label htmlFor="minutes">Minutes (10 to 240)</label>
      <input
        id="minutes"
        type="number"
        name="minutes"
        value={form.minutes}
        onChange={handleChange}
        className={errors.minutes ? 'bad' : ''}
      />
      {errors.minutes && <p className="err">{errors.minutes}</p>}

      <label>Priority</label>
      <div className="radio-group">
        {['low', 'medium', 'high'].map((p) => (
          <label key={p} className="inline-label">
            <input
              type="radio"
              name="priority"
              value={p}
              checked={form.priority === p}
              onChange={handleChange}
            />
            {p.charAt(0).toUpperCase() + p.slice(1)}
          </label>
        ))}
      </div>
      {errors.priority && <p className="err">{errors.priority}</p>}

      <label className="inline-label" style={{ marginTop: '14px' }}>
        <input
          type="checkbox"
          name="done"
          checked={Boolean(form.done)}
          onChange={handleChange}
        />
        Completed (Done)
      </label>

      <button className="btn" type="submit" disabled={saving} style={{ marginTop: 16 }}>
        {saving ? 'Saving...' : submitLabel}
      </button>
    </form>
  );
}