// ===== Types =====
export interface Service {
    id: string;
    name: string;
    price: number;
    duration: number;
}

export interface Staff {
    id: string;
    name: string;
    schedule: string;
    maxPerDay: number;
}

export interface Appointment {
    id: string;
    customerName: string;
    serviceId: string;
    staffId: string;
    date: string;
    time: string;
    status: 'Chờ duyệt' | 'Xác nhận' | 'Hoàn thành' | 'Hủy';
}

export interface Review {
    id: string;
    appointmentId: string;
    staffId: string;
    serviceId: string;
    rating: number;
    comment: string;
    reply: string;
}

// ===== Constants & Helpers =====
export const KEYS = {
    services: 'booking_services',
    staffs: 'booking_staffs',
    appointments: 'booking_appointments',
    reviews: 'booking_reviews',
};

export const STATUS_COLORS: Record<string, string> = {
    'Chờ duyệt': 'orange',
    'Xác nhận': 'blue',
    'Hoàn thành': 'green',
    'Hủy': 'red',
};

export const loadLS = <T,>(key: string): T[] =>
    JSON.parse(localStorage.getItem(key) || '[]');

export const saveLS = (key: string, data: any) =>
    localStorage.setItem(key, JSON.stringify(data));
