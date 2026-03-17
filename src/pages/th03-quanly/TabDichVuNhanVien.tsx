import React from 'react';
import { Card, Table, Button, Space, Popconfirm, Rate } from 'antd';
import { Typography } from 'antd';
import { Row, Col } from 'antd';
import { Service, Staff } from './shared';

const { Text } = Typography;

interface Props {
    services: Service[];
    staffs: Staff[];
    avgRating: (staffId: string) => number;
    openModal: (type: string, item?: any, editData?: any) => void;
    handleDelete: (id: string, type: 'service' | 'staff') => void;
}

const TabDichVuNhanVien: React.FC<Props> = ({ services, staffs, avgRating, openModal, handleDelete }) => (
    <Row gutter={16}>
        <Col span={12}>
            <Card
                title="Danh sách Dịch vụ"
                size="small"
                extra={<Button type="primary" size="small" onClick={() => openModal('service')}>Thêm</Button>}
            >
                <Table<Service>
                    dataSource={services}
                    rowKey="id"
                    size="small"
                    pagination={{ pageSize: 5 }}
                    columns={[
                        { title: 'Tên dịch vụ', dataIndex: 'name' },
                        { title: 'Giá (VNĐ)', dataIndex: 'price', render: p => p.toLocaleString() },
                        { title: 'Thời gian', dataIndex: 'duration', render: d => `${d} phút` },
                        {
                            title: '', width: 80,
                            render: (_, r) => (
                                <Space>
                                    <Button size="small" onClick={() => openModal('service', null, r)}>Sửa</Button>
                                    <Popconfirm title="Xác nhận xóa?" onConfirm={() => handleDelete(r.id, 'service')}>
                                        <Button size="small" danger>Xóa</Button>
                                    </Popconfirm>
                                </Space>
                            )
                        }
                    ]}
                />
            </Card>
        </Col>

        <Col span={12}>
            <Card
                title="Danh sách Nhân viên"
                size="small"
                extra={<Button type="primary" size="small" onClick={() => openModal('staff')}>Thêm</Button>}
            >
                <Table<Staff>
                    dataSource={staffs}
                    rowKey="id"
                    size="small"
                    pagination={{ pageSize: 5 }}
                    columns={[
                        { title: 'Tên NV', dataIndex: 'name' },
                        { title: 'Lịch làm', dataIndex: 'schedule' },
                        { title: 'Giới hạn', dataIndex: 'maxPerDay', render: m => `${m} KH/ngày` },
                        {
                            title: 'Đánh giá TB',
                            render: (_, r) => {
                                const avg = avgRating(r.id);
                                return avg > 0
                                    ? <><Rate disabled allowHalf defaultValue={avg} style={{ fontSize: 12 }} /> <Text type="secondary">({avg.toFixed(1)})</Text></>
                                    : <Text type="secondary">Chưa có</Text>;
                            }
                        },
                        {
                            title: '', width: 80,
                            render: (_, r) => (
                                <Space>
                                    <Button size="small" onClick={() => openModal('staff', null, r)}>Sửa</Button>
                                    <Popconfirm title="Xác nhận xóa?" onConfirm={() => handleDelete(r.id, 'staff')}>
                                        <Button size="small" danger>Xóa</Button>
                                    </Popconfirm>
                                </Space>
                            )
                        }
                    ]}
                />
            </Card>
        </Col>
    </Row>
);

export default TabDichVuNhanVien;
