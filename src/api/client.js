// Name: Your Name | RegNo: Your-Reg-No
const SIMULATE_OFFLINE = false;
const KEY = 'study-planner-sessions';
const PRIORITIES = ['low', 'medium', 'high'];

const SEED = [
  { id: 1, subject: 'Web Engineering', topic: 'React Context & Hooks', minutes: 60, priority: 'high', done: true },
  { id: 2, subject: 'Database Systems', topic: 'SQL Joins & Indexing', minutes: 45, priority: 'medium', done: false },
  { id: 3, subject: 'Operating Systems', topic: 'Process Scheduling', minutes: 90, priority: 'high', done: false },
  { id: 4, subject: 'Software Engineering', topic: 'Agile & Scrum Ceremonies', minutes: 30, priority: 'low', done: true },
];

export class ApiError extends Error {
  constructor(message, status, errors) {
    super(message);
    this.status = status;
    this.errors = errors || {};
  }
}

function readDb() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore storage errors
  }
  return SEED.map((s) => ({ ...s }));
}

function writeDb(sessions) {
  try {
    localStorage.setItem(KEY, JSON.stringify(sessions));
  } catch {
    // ignore storage errors
  }
}

function validate(body, partial) {
  const errors = {};
  if (!partial || 'subject' in body) {
    if (typeof body.subject !== 'string' || body.subject.trim().length < 2) {
      errors.subject = 'Subject must be at least 2 characters';
    }
  }
  if (!partial || 'topic' in body) {
    if (typeof body.topic !== 'string' || body.topic.trim().length < 3) {
      errors.topic = 'Topic must be at least 3 characters';
    }
  }
  if (!partial || 'minutes' in body) {
    const m = Number(body.minutes);
    if (!Number.isInteger(m) || m < 10 || m > 240) {
      errors.minutes = 'Minutes must be between 10 and 240';
    }
  }
  if (!partial || 'priority' in body) {
    if (!PRIORITIES.includes(body.priority)) {
      errors.priority = 'Priority must be low, medium, or high';
    }
  }
  if (!partial || 'done' in body) {
    if (typeof body.done !== 'boolean') {
      errors.done = 'Done must be true or false';
    }
  }
  return errors;
}

function check(body, partial) {
  const errors = validate(body, partial);
  if (Object.keys(errors).length > 0) {
    throw new ApiError('Validation failed', 400, errors);
  }
}

function clean(body) {
  const out = {};
  if ('subject' in body) out.subject = String(body.subject).trim();
  if ('topic' in body) out.topic = String(body.topic).trim();
  if ('minutes' in body) out.minutes = Number(body.minutes);
  if ('priority' in body) out.priority = body.priority;
  if ('done' in body) out.done = Boolean(body.done);
  return out;
}

function handle(method, id, body) {
  const sessions = readDb();
  if (method === 'GET' && id === null) return sessions;

  const index = sessions.findIndex((s) => s.id === id);
  if (method !== 'POST' && id !== null && index === -1) {
    throw new ApiError('Study session not found', 404);
  }

  if (method === 'GET') return sessions[index];

  if (method === 'POST') {
    check(body, false);
    const nextId = sessions.reduce((max, s) => Math.max(max, s.id), 0) + 1;
    const session = { id: nextId, done: false, ...clean(body) };
    writeDb([...sessions, session]);
    return session;
  }

  if (method === 'PUT' || method === 'PATCH') {
    check(body, method === 'PATCH');
    const saved = { ...sessions[index], ...clean(body), id };
    sessions[index] = saved;
    writeDb(sessions);
    return saved;
  }

  if (method === 'DELETE') {
    writeDb(sessions.filter((s) => s.id !== id));
    return null;
  }
}

function request(method, id, body) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (SIMULATE_OFFLINE) {
        reject(new ApiError('Cannot reach the server. Check your connection.', 0));
        return;
      }
      try {
        resolve(handle(method, id, body));
      } catch (e) {
        reject(e);
      }
    }, 300);
  });
}

export const sessionsApi = {
  list: () => request('GET', null),
  get: (id) => request('GET', id),
  create: (session) => request('POST', null, session),
  update: (id, session) => request('PUT', id, session),
  patch: (id, changes) => request('PATCH', id, changes),
  remove: (id) => request('DELETE', id),
};