export interface Book {
    id: string;
    year: number;
    currentEntry: number;
}

export interface Decision {
    id: string;
    decisionNumber: string;
    date: string; 
    bookId: string;
    summary?: string;
    lookupCount: number;
}

export interface Config {
    id: string;
    name: string;
    dataType: 'String' | 'Number' | 'Date';
}

export interface Diploma {
    id: string;
    decisionId: string;
    entryNumber: number;
    diplomaNumber: string;
    studentId: string;
    fullName: string;
    dob: string;
    dynamicData: Record<string, any>;
}

export const KEYS = {
    books: 'vb_books',
    decisions: 'vb_decisions',
    configs: 'vb_configs',
    diplomas: 'vb_diplomas',
};

export const loadLS = <T,>(key: string): T[] => {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : [];
    } catch (e) {
        console.error('Error loading from LS', e);
        return [];
    }
};

export const saveLS = (key: string, data: any) => {
    localStorage.setItem(key, JSON.stringify(data));
};
