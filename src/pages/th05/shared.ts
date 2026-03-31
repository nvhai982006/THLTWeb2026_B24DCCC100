export const loadLS = <T>(key: string): T[] => {
    try {
        const d = localStorage.getItem(key);
        if (d) return JSON.parse(d);
        return [];
    } catch {
        return [];
    }
};

export const saveLS = (key: string, data: any) => {
    localStorage.setItem(key, JSON.stringify(data));
};

export const KEYS = {
    clubs: 'th05_clubs',
    applications: 'th05_applications',
    history: 'th05_action_history',
};

export interface Club {
    id: string;
    avatar: string;
    name: string;
    establishedDate: string;
    description: string;
    president: string;
    isActive: boolean;
}

export type AppStatus = 'Pending' | 'Approved' | 'Rejected';

export interface Application {
    id: string;
    fullName: string;
    email: string;
    phone: string;
    gender: 'Nam' | 'Nữ' | 'Khác';
    address: string;
    skills: string;
    clubId: string;
    reasonToJoin: string;
    status: AppStatus;
    rejectionReason?: string;
}

export interface HistoryAction {
    id: string;
    applicationId: string;
    timestamp: string; // ISO string 
    actionDetail: string; 
}

export const formatDateDDMMYYYYHHMM = (date: Date) => {
    const pad = (n: number) => n.toString().padStart(2, '0');
    return `${pad(date.getHours())}h${pad(date.getMinutes())} ${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}`;
};
