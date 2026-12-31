import { useQuery } from '@tanstack/react-query';
import { api } from './client';

const STORAGE_KEY = 'blackcats_categories';

const remembered = () => {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return Array.isArray(saved) && saved.length ? saved : undefined;
    } catch {
        return undefined;
    }
};

// The category list barely changes, so the last one is kept in the browser. On a reload the
// header, home page and forms show it straight away and refresh it quietly in the background.
export const useCategories = () => useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
        const { data } = await api('/categories');
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        } catch {
            // Storage can be full or blocked. The list still works without it.
        }
        return data;
    },
    initialData: remembered,
    initialDataUpdatedAt: 0,
    staleTime: 5 * 60 * 1000,
});
