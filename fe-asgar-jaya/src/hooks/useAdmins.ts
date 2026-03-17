import { AdminAccount } from '../types';
import { usePersistentState } from './usePersistentState';

const INITIAL_ADMINS: AdminAccount[] = [
    { id: 'ADM-1', username: 'admin', email: 'asgar-staff@mail.com', role: 'Admin', dateJoined: '2024-01-10' },
    { id: 'ADM-2', username: 'bambang_asgar', email: 'bambang@mail.com', role: 'Admin', dateJoined: '2024-02-15' },
];

export function useAdmins() {
    const [admins, setAdmins] = usePersistentState<AdminAccount[]>('asgar_admins', INITIAL_ADMINS);

    const addAdmin = (admin: Omit<AdminAccount, 'id' | 'dateJoined'>) => {
        const newAdmin: AdminAccount = {
            ...admin,
            id: `ADM-${Date.now()}`,
            role: 'Admin',
            dateJoined: new Date().toISOString().split('T')[0]
        };
        setAdmins(prev => [...prev, newAdmin]);
    };

    const deleteAdmin = (id: string) => {
        setAdmins(prev => prev.filter(a => a.id !== id));
    };

    return { admins, addAdmin, deleteAdmin };
}
