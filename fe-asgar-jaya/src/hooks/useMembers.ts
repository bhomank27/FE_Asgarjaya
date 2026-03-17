import { MemberData } from '../types';
import { usePersistentState } from './usePersistentState';

const INITIAL_MEMBERS: MemberData[] = [
    { id: 'AG-001', name: 'H. Ahmad Syarif', job: 'PNS', birthPlace: 'Garut', birthDate: '1975-05-12' },
    { id: 'AG-002', name: 'Drs. Bambang Sudarso', job: 'Wiraswasta', birthPlace: 'Bandung', birthDate: '1980-11-20' },
];

export function useMembers() {
    const [members, setMembers] = usePersistentState<MemberData[]>('asgar_members', INITIAL_MEMBERS);

    const addMember = (member: MemberData) => {
        setMembers(prev => [...prev, member]);
    };

    const updateMember = (id: string, updated: Partial<MemberData>) => {
        setMembers(prev => prev.map(m => m.id === id ? { ...m, ...updated } : m));
    };

    const deleteMember = (id: string) => {
        setMembers(prev => prev.filter(m => m.id !== id));
    };

    return { members, addMember, updateMember, deleteMember };
}
