import { apiClient } from './apiClient';
import { mockStore } from './mockStore';

const useApi = import.meta.env.PROD || Boolean(import.meta.env.VITE_API_BASE_URL);

export const dataService = useApi ? apiClient : mockStore;

export const isLiveMode = useApi;