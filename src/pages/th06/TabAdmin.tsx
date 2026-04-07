import React from 'react';
import { Table, Button, Space, Popconfirm, Row, Col, Typography } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import ReactApexChart from 'react-apexcharts';
import { Destination, ItineraryItem } from './shared';

const { Title } = Typography;

interface TabAdminProps {
    destinations: Destination[];
    itineraries: ItineraryItem[];
    openModal: (type: string, record?: Destination | null) => void;
    handleDelete: (id: string, type: string) => void;
}

const TabAdmin: React.FC<TabAdminProps> = ({ destinations, itineraries, openModal, handleDelete }) => {

    const columns = [
        { title: 'Tên', dataIndex: 'name', key: 'name', width: 200 },
        { title: 'Loại', dataIndex: 'type', key: 'type', width: 100 },
        { 
            title: 'Chi phí (VND)', 
            dataIndex: 'price', 
            key: 'price',
            render: (val: number) => new Intl.NumberFormat('vi-VN').format(val)
        },
        { title: 'Địa điểm', dataIndex: 'location', key: 'location' },
        {
            title: 'Hành động',
            key: 'action',
            width: 150,
            render: (_: any, record: Destination) => (
                <Space size="middle">
                    <Button type="text" icon={<EditOutlined />} onClick={() => openModal('destination', record)} />
                    <Popconfirm title="Xóa địa điểm này?" onConfirm={() => handleDelete(record.id, 'destination')}>
                        <Button type="text" danger icon={<DeleteOutlined />} />
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    const statsLocationType = destinations.reduce((acc, curr) => {
        acc[curr.type] = (acc[curr.type] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    const barOptions = {
        chart: { type: 'bar' },
        plotOptions: { bar: { borderRadius: 4, horizontal: true } },
        dataLabels: { enabled: false },
        xaxis: { categories: Object.keys(statsLocationType).map(t => t.toUpperCase()) },
        colors: ['#1890ff']
    };
    const barSeries = [{ data: Object.values(statsLocationType) }];

    return (
        <div>
            <Row gutter={[24, 24]} style={{ marginBottom: 24 }}>
                <Col xs={24} md={12}>
                    <div style={{ background: '#fff', padding: 24, borderRadius: 8, height: '100%' }}>
                        <Title level={5}>Thống kê ứng dụng nhanh</Title>
                        <p>Tổng số điểm đến gốc: <strong>{destinations.length}</strong></p>
                        <p>Tổng lượt điểm đến được booking vào lịch trình: <strong>{itineraries.length}</strong></p>
                    </div>
                </Col>
                <Col xs={24} md={12}>
                    <div style={{ background: '#fff', padding: 24, borderRadius: 8, height: '100%' }}>
                        <Title level={5}>Số lượng theo loại hình</Title>
                        <ReactApexChart 
                            // @ts-ignore
                            options={barOptions} 
                            series={barSeries} 
                            type="bar" 
                            height={150} 
                        />
                    </div>
                </Col>
            </Row>

            <div style={{ background: '#fff', padding: 24, borderRadius: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                    <Title level={4}>Quản lý dữ liệu</Title>
                    <Button type="primary" icon={<PlusOutlined />} onClick={() => openModal('destination', null)}>Thêm mới</Button>
                </div>
                <Table 
                    columns={columns} 
                    dataSource={destinations} 
                    rowKey="id" 
                    scroll={{ x: 800 }}
                    pagination={{ pageSize: 5 }}
                />
            </div>
        </div>
    );
};

export default TabAdmin;
