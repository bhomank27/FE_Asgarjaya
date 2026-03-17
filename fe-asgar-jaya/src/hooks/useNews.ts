import { NewsItem } from '../types';
import { usePersistentState } from './usePersistentState';

const INITIAL_NEWS: NewsItem[] = [
    { id: 'N-1', title: 'Silaturahmi Akbar Garut 2024', category: 'Undangan', date: '2024-10-15', image: 'https://picsum.photos/seed/news1/400/200' },
];

export function useNews() {
    const [news, setNews] = usePersistentState<NewsItem[]>('asgar_news', INITIAL_NEWS);

    const addNews = (newsItem: Omit<NewsItem, 'id'>) => {
        const newItem: NewsItem = {
            ...newsItem,
            id: `N-${Date.now()}`,
            date: newsItem.date || new Date().toISOString().split('T')[0],
            image: newsItem.image || 'https://picsum.photos/seed/default/400/200'
        };
        setNews(prev => [newItem, ...prev]);
    };

    const deleteNews = (id: string) => {
        setNews(prev => prev.filter(n => n.id !== id));
    };

    return { news, addNews, deleteNews };
}
