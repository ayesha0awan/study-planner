// Name: Your Name | RegNo: Your-Reg-No
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { sessionsApi } from '../api/client.js';

const SessionsContext = createContext(null);

export function SessionsProvider({ children }) {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionError, setActionError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setSessions(await sessionsApi.list());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function addSession(data) {
    const created = await sessionsApi.create(data);
    setSessions((prev) => [...prev, created]);
    return created;
  }

  async function updateSession(id, data) {
    const saved = await sessionsApi.update(id, data);
    setSessions((prev) => prev.map((s) => (s.id === id ? saved : s)));
    return saved;
  }

  async function toggleDone(id, currentDone) {
    setActionError(null);
    try {
      const saved = await sessionsApi.patch(id, { done: !currentDone });
      setSessions((prev) => prev.map((s) => (s.id === id ? saved : s)));
    } catch (e) {
      setActionError(e.message);
    }
  }

  async function removeSession(id) {
    setActionError(null);
    try {
      await sessionsApi.remove(id);
      setSessions((prev) => prev.filter((s) => s.id !== id));
    } catch (e) {
      setActionError(e.message);
    }
  }

  const value = {
    sessions,
    loading,
    error,
    actionError,
    reload: load,
    addSession,
    updateSession,
    toggleDone,
    removeSession,
  };

  return <SessionsContext.Provider value={value}>{children}</SessionsContext.Provider>;
}

export function useSessions() {
  const ctx = useContext(SessionsContext);
  if (!ctx) throw new Error('useSessions must be used inside <SessionsProvider>');
  return ctx;
}