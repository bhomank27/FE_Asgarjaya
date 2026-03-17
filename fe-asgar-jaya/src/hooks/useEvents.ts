import { EventItem } from '../types';
import { usePersistentState } from './usePersistentState';

const INITIAL_EVENTS: EventItem[] = [
    { id: 'E-1', name: 'Rapat Tahunan Pengurus', date: '2024-11-01', location: 'Kantor Pusat Asgar', image: 'https://picsum.photos/seed/event1/400/200' },
];

export function useEvents() {
    const [events, setEvents] = usePersistentState<EventItem[]>('asgar_events', INITIAL_EVENTS);

    const addEvent = (event: Omit<EventItem, 'id'>) => {
        const newEvent: EventItem = {
            ...event,
            id: `E-${Date.now()}`,
            image: event.image || 'https://picsum.photos/seed/default/400/200'
        };
        setEvents(prev => [newEvent, ...prev]);
    };

    const deleteEvent = (id: string) => {
        setEvents(prev => prev.filter(e => e.id !== id));
    };

    return { events, addEvent, deleteEvent };
}
