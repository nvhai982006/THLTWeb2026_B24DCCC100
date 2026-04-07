import React, { useState, useMemo } from 'react';
import { Row, Col, Typography, InputNumber, Button, Alert, List, message } from 'antd';
import { SettingOutlined, WarningOutlined, CheckCircleOutlined } from '@ant-design/icons';
import ReactApexChart from 'react-apexcharts';
import { ItineraryItem } from './shared';

const { Title, Text } = Typography;

interface TabNganSachProps {
    itineraries: ItineraryItem[];
    budgetLimit: number;
    setBudgetLimit: (val: number) => void;
    save: (key: string, data: any) => void;
    KEYS: any;
}

const formatVND = (price: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
};

const TabNganSach: React.FC<TabNganSachProps> = ({ itineraries, budgetLimit, setBudgetLimit, save, KEYS }) => {
    
    const [editLimit, setEditLimit] = useState<number | null>(budgetLimit);

    const handleSaveLimit = () => {
        if (editLimit && editLimit > 0) {
            setBudgetLimit(editLimit);
            save(KEYS.BUDGET, editLimit);
            message.success('Đã cập nhật giới hạn ngân sách!');
        }
    };

    const { food, stay, travel, other } = useMemo(() => {
        return itineraries.reduce((acc, current) => {
            acc.food += current.costs.food || 0;
            acc.stay += current.costs.stay || 0;
            acc.travel += current.costs.travel || 0;
            
            const specifics = (current.costs.food || 0) + (current.costs.stay || 0) + (current.costs.travel || 0);
            if (current.price > specifics) {
                acc.other += (current.price - specifics);
            }
            
            return acc;
        }, { food: 0, stay: 0, travel: 0, other: 0 });
    }, [itineraries]);

    const totalSpent = food + stay + travel + other;
    const isOverBudget = totalSpent > budgetLimit;
    const percentUsed = budgetLimit > 0 ? (totalSpent / budgetLimit) * 100 : 0;

    const pieState = {
        series: [food, stay, travel, other].filter(v => v > 0),
        options: {
            chart: { type: 'donut' },
            labels: ['Ăn uống', 'Lưu trú', 'Di chuyển', 'Khác'].filter((_, i) => [food, stay, travel, other][i] > 0),
            colors: ['#ff9800', '#2196f3', '#4caf50', '#9c27b0'],
            tooltip: {
                y: {
                    formatter: function (val: number) {
                        return formatVND(val);
                    }
                }
            },
            plotOptions: {
                pie: {
                    donut: {
                        labels: {
                            show: true,
                            name: { show: true },
                            value: { formatter: (val: string) => formatVND(Number(val)) },
                            total: {
                                show: true,
                                label: 'Tổng chi tiêu',
                                formatter: () => formatVND(totalSpent)
                            }
                        }
                    }
                }
            }
        }
    };

    return (
        <Row gutter={[24, 24]}>
            <Col xs={24} md={10}>
                <div className="budget-card">
                    <Title level={4}>Thiết lập ngân sách</Title>
                    <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
                        <InputNumber 
                            style={{ flexGrow: 1 }} 
                            size="large"
                            value={editLimit} 
                            onChange={val => setEditLimit(val as number)}
                            formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                            parser={value => value ? Number(value.replace(/\$\s?|(,*)/g, '')) : 0}
                            addonAfter="VND"
                        />
                        <Button size="large" type="primary" icon={<SettingOutlined />} onClick={handleSaveLimit}>
                            Cập nhật
                        </Button>
                    </div>

                    <List size="small" bordered style={{ marginBottom: 24, borderRadius: 8 }}>
                        <List.Item style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <Text>Giới hạn ngân sách:</Text>
                            <strong>{formatVND(budgetLimit)}</strong>
                        </List.Item>
                        <List.Item style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <Text>Đã lên kế hoạch chi tiêu:</Text>
                            <strong style={{ color: isOverBudget ? '#f5222d' : '#52c41a' }}>{formatVND(totalSpent)}</strong>
                        </List.Item>
                        <List.Item style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <Text>Ngân sách còn lại:</Text>
                            <strong>{formatVND(budgetLimit - totalSpent)}</strong>
                        </List.Item>
                    </List>

                    {isOverBudget ? (
                        <Alert 
                            message="Cảnh báo vượt ngân sách!" 
                            description={`Bạn đã tiêu vượt chi ${formatVND(totalSpent - budgetLimit)}. Hãy điều chỉnh lại lượng điểm đến hoặc nới lỏng ngân sách.`} 
                            type="error" 
                            showIcon 
                            icon={<WarningOutlined />}
                        />
                    ) : (
                        <Alert 
                            message="Ngân sách an toàn" 
                            description={`Bạn đã sử dụng ${percentUsed.toFixed(1)}% ngân sách.`} 
                            type="success" 
                            showIcon 
                            icon={<CheckCircleOutlined />}
                        />
                    )}
                </div>
            </Col>

            <Col xs={24} md={14}>
                <div className="budget-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <Title level={4}>Phân bổ chi phí</Title>
                    {totalSpent > 0 ? (
                        <ReactApexChart 
                            // @ts-ignore
                            options={pieState.options as any} 
                            series={pieState.series} 
                            type="donut" 
                            width="100%" 
                            height={350} 
                        />
                    ) : (
                        <div style={{ height: 350, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999' }}>
                            Chưa có dữ liệu chi tiêu. Hãy thêm địa điểm vào lịch trình!
                        </div>
                    )}
                </div>
            </Col>
        </Row>
    );
};

export default TabNganSach;
