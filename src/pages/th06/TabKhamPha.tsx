import React, { useState, useMemo } from 'react';
import { Row, Col, Card, Rate, Button, Input, Select, Tag, message } from 'antd';
import { SearchOutlined, EnvironmentOutlined, ClockCircleOutlined, DollarCircleOutlined } from '@ant-design/icons';
import { Destination, ItineraryItem } from './shared';

const { Option } = Select;

interface TabKhamPhaProps {
    destinations: Destination[];
    itineraries: ItineraryItem[];
    setItineraries: (val: ItineraryItem[]) => void;
    save: (key: string, data: any) => void;
    KEYS: any;
}

const TabKhamPha: React.FC<TabKhamPhaProps> = ({ destinations, itineraries, setItineraries, save, KEYS }) => {

    // Filters
    const [searchText, setSearchText] = useState('');
    const [typeFilter, setTypeFilter] = useState<string>('all');
    const [priceFilter, setPriceFilter] = useState<string>('all');

    const handleAdd = (dest: Destination) => {
        const newItem: ItineraryItem = {
            ...dest,
            itineraryId: Date.now().toString() + Math.floor(Math.random() * 100),
            day: 1 // default to day 1
        };
        const newData = [...itineraries, newItem];
        setItineraries(newData);
        save(KEYS.ITINERARY, newData);
        message.success(`Đã thêm ${dest.name} vào lịch trình (Ngày 1)`);
    };

    const filteredDestinations = useMemo(() => {
        return destinations.filter(d => {
            const matchText = d.name.toLowerCase().includes(searchText.toLowerCase()) ||
                d.location.toLowerCase().includes(searchText.toLowerCase());
            const matchType = typeFilter === 'all' || d.type === typeFilter;

            let matchPrice = true;
            if (priceFilter === 'under2m') matchPrice = d.price < 2000000;
            if (priceFilter === '2m-3m') matchPrice = d.price >= 2000000 && d.price <= 3000000;
            if (priceFilter === 'over3m') matchPrice = d.price > 3000000;

            return matchText && matchType && matchPrice;
        });
    }, [destinations, searchText, typeFilter, priceFilter]);

    const formatVND = (price: number) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
    };

    const getTypeColor = (type: string) => {
        switch (type) {
            case 'biển': return 'blue';
            case 'núi': return 'green';
            case 'thành phố': return 'orange';
            default: return 'default';
        }
    };

    return (
        <div>
            {/* Filter Bar */}
            <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
                <Col xs={24} md={10}>
                    <Input
                        placeholder="Tìm kiếm điểm đến hoặc địa điểm..."
                        prefix={<SearchOutlined />}
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        size="large"
                    />
                </Col>
                <Col xs={12} md={7}>
                    <Select defaultValue="all" size="large" style={{ width: '100%' }} onChange={setTypeFilter}>
                        <Option value="all">Tất cả loại hình</Option>
                        <Option value="biển">Biển</Option>
                        <Option value="núi">Núi</Option>
                        <Option value="thành phố">Thành phố</Option>
                    </Select>
                </Col>
                <Col xs={12} md={7}>
                    <Select defaultValue="all" size="large" style={{ width: '100%' }} onChange={setPriceFilter}>
                        <Option value="all">Mọi mức giá</Option>
                        <Option value="under2m">Dưới 2.000.000đ</Option>
                        <Option value="2m-3m">2.000.000đ - 3.000.000đ</Option>
                        <Option value="over3m">Trên 3.000.000đ</Option>
                    </Select>
                </Col>
            </Row>
            <Row gutter={[24, 24]}>
                {filteredDestinations.map(dest => (
                    <Col xs={24} sm={12} md={8} lg={6} key={dest.id}>
                        <Card
                            className="th06-card"
                            hoverable
                            actions={[
                                <Button type="primary" onClick={() => handleAdd(dest)}>
                                    Thêm vào lịch trình
                                </Button>
                            ]}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <h3 style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>{dest.name}</h3>
                                <Tag color={getTypeColor(dest.type)}>{dest.type}</Tag>
                            </div>

                            <div style={{ marginTop: 8, marginBottom: 8 }}>
                                <Rate disabled defaultValue={dest.rating} style={{ fontSize: 14 }} allowHalf />
                                <span style={{ marginLeft: 8, color: '#666', fontSize: 12 }}>({dest.rating})</span>
                            </div>

                            <p style={{ margin: '4px 0', color: '#666', display: 'flex', alignItems: 'center', gap: 6 }}>
                                <EnvironmentOutlined /> {dest.location}
                            </p>
                            <p style={{ margin: '4px 0', color: '#666', display: 'flex', alignItems: 'center', gap: 6 }}>
                                <ClockCircleOutlined /> Thời gian lý tưởng: {dest.timeToVisit}h
                            </p>

                            <p className="card-desc" style={{ marginTop: 12 }}>
                                {dest.description}
                            </p>

                            <div className="card-price" style={{ marginTop: 'auto', paddingTop: 16 }}>
                                <DollarCircleOutlined /> Chi phí ước tính:<br />
                                <span style={{ fontSize: 20 }}>{formatVND(dest.price)}</span>
                            </div>
                        </Card>
                    </Col>
                ))}
            </Row>
            {filteredDestinations.length === 0 && (
                <div style={{ textAlign: 'center', padding: '40px 0', color: '#999' }}>
                    Không tìm thấy điểm đến nào phù hợp.
                </div>
            )}
        </div>
    );
};

export default TabKhamPha;
