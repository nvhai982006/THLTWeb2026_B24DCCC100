export const KEYS = {
    DESTINATIONS: 'th06_destinations_v4',
    ITINERARY: 'th06_itinerary_v4',
    BUDGET: 'th06_budget_v4'
};

export function loadLS<T>(key: string, defaultVal: any = []): T[] | any {
    try {
        const saved = localStorage.getItem(key);
        if (saved) return JSON.parse(saved);
    } catch (e) { }
    return defaultVal;
}

export function saveLS(key: string, data: any) {
    localStorage.setItem(key, JSON.stringify(data));
}

export interface Destination {
    id: string;
    name: string;
    location: string;
    description: string;
    type: string;
    price: number;
    rating: number;
    timeToVisit: number;
    costs: {
        food: number;
        stay: number;
        travel: number;
    };
}

export interface ItineraryItem extends Destination {
    itineraryId: string;
    day: number;
}

export const initialDestinations: Destination[] = [
    {
        id: '1',
        name: 'Vịnh Hạ Long',
        location: 'Quảng Ninh',
        description: 'Vịnh Hạ Long - Di sản thiên nhiên thế giới với hàng ngàn hòn đảo đá vôi kỳ vĩ.',
        type: 'biển',
        price: 2500000,
        rating: 4.8,
        timeToVisit: 24,
        costs: { food: 800000, stay: 1200000, travel: 500000 }
    },
    {
        id: '2',
        name: 'Hội An',
        location: 'Quảng Nam',
        description: 'Thành phố cổ mộc mạc lưu giữ những giá trị văn hóa và kiến trúc độc đáo.',
        type: 'thành phố',
        price: 1800000,
        rating: 4.5,
        timeToVisit: 6,
        costs: { food: 500000, stay: 800000, travel: 500000 }
    },
    {
        id: '3',
        name: 'Fansipan',
        location: 'Sapa, Lào Cai',
        description: 'Nóc nhà Đông Dương, nơi tuyệt vời để săn mây và cảm nhận cái lạnh vùng cao.',
        type: 'núi',
        price: 3200000,
        rating: 4.9,
        timeToVisit: 36,
        costs: { food: 900000, stay: 1500000, travel: 800000 }
    },
    {
        id: '4',
        name: 'Bãi biển Mỹ Khê',
        location: 'Đà Nẵng',
        description: 'Một trong những bãi biển quyến rũ nhất hành tinh được bình chọn bởi Forbes.',
        type: 'biển',
        price: 2000000,
        rating: 4.6,
        timeToVisit: 12,
        costs: { food: 600000, stay: 1000000, travel: 400000 }
    },
    {
        id: '5',
        name: 'Đà Lạt',
        location: 'Lâm Đồng',
        description: 'Thành phố sương mù, mộng mơ với khí hậu quanh năm mát mẻ.',
        type: 'núi',
        price: 2200000,
        rating: 4.7,
        timeToVisit: 48,
        costs: { food: 700000, stay: 1000000, travel: 500000 }
    },
    {
        id: '6',
        name: 'Cố đô Huế',
        location: 'Thừa Thiên Huế',
        description: 'Quần thể di tích Cố đô Huế mang đậm dấu ấn lịch sử, văn hóa triều Nguyễn.',
        type: 'thành phố',
        price: 1500000,
        rating: 4.4,
        timeToVisit: 20,
        costs: { food: 400000, stay: 700000, travel: 400000 }
    }
];
