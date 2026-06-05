import { createContext, useContext, useState, useCallback } from 'react';
import { dataService } from '../services/dataService';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [business, setBusiness] = useState(null);
  const [currentWorker, setCurrentWorker] = useState(null);
  const [shifts, setShifts] = useState([]);
  const [workers, setWorkers] = useState([]);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message) => setToast(message), []);

  const login = async (email, password, role) => {
    const u = await dataService.login(email, password, role);
    setUser(u);
    return u;
  };

  const logout = () => {
    setUser(null);
    setBusiness(null);
    setCurrentWorker(null);
    setShifts([]);
    setWorkers([]);
  };

  const loadBusinesses = async () => {
    const list = await dataService.listBusinesses();
    if (list.length > 0) setBusiness(list[0]);
    return list;
  };

  const saveBusiness = async (data) => {
    const row = await dataService.createBusiness(data);
    setBusiness(row);
    return row;
  };

  const loadWorkers = async (businessId) => {
    const list = await dataService.listWorkers(businessId);
    setWorkers(list);
    return list;
  };

  const saveWorker = async (data) => {
    const row = await dataService.createWorker({
      ...data,
      business_id: business?.id,
    });
    setCurrentWorker(row);
    setWorkers((prev) => [...prev, row]);
    return row;
  };

  const loadShifts = async (businessId) => {
    const list = await dataService.listShifts(businessId);
    setShifts(list);
    return list;
  };

  const saveShift = async (data) => {
    const row = await dataService.createShift({
      ...data,
      business_id: business?.id,
    });
    setShifts((prev) => [...prev, row]);
    return row;
  };

  const publishRoster = async () => {
    const result = await dataService.publishShifts(business.id);
    await loadShifts(business.id);
    return result;
  };

  const value = {
    user,
    business,
    currentWorker,
    shifts,
    workers,
    toast,
    login,
    logout,
    loadBusinesses,
    saveBusiness,
    loadWorkers,
    saveWorker,
    loadShifts,
    saveShift,
    publishRoster,
    showToast,
    setToast,
    setCurrentWorker,
    dataService,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
