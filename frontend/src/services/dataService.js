import { apiClient } from './apiClient';
import { mockStore } from './mockStore';

const useApi = Boolean(import.meta.env.VITE_API_BASE_URL);

export const dataService = useApi ? apiClient : mockStore;

export const isLiveMode = useApi;
