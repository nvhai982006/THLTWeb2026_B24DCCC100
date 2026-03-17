import React from 'react';
import { Table, Button, Space, Tag, Popconfirm, Badge } from 'antd';
import { Appointment, Service, Staff, Review, STATUS_COLORS } from './shared';

interface Props {
    appointments: Appointment[];
    services: Service[];
    staffs: Staff[];
    reviews: Review[];
    openModal: (type: string, item?: any, editData?: any) => void;
    changeStatus: (id: string, newStatus: Appointment['status']) => void;
}

export const LichHenTabLabel: React.FC<{ appointments: Appointment[] }> = ({ appointments }) => (
    <>Lịch hẹn <Badge count={appointments.filter(a => a.status === 'Chờ duyệt').length} /></>
);

const TabLichHen: React.FC<Props> = ({ appointments, services, staffs, reviews, openModal, changeStatus }) => (
    <>
        <Button type="primary" onClick={() => openModal('appointment')} style={{ marginBottom: 12 }}>
            Tạo Lịch Hẹn Mới
        </Button>
        <Table<Appointment>
            dataSource={[...appointments].sort((a, b) => `${a.date} ${a.time}` > `${b.date} ${b.time}` ? -1 : 1)}
            rowKey="id"
            pagination={{ pageSize: 8 }}
            columns={[
                { title: 'Khách hàng', dataIndex: 'customerName', render: t => <b>{t}</b> },
                { title: 'Ngày', dataIndex: 'date' },
                { title: 'Giờ', dataIndex: 'time' },
                { title: 'Dịch vụ', render: r => services.find(s => s.id === r.serviceId)?.name ?? '—' },
                { title: 'Nhân viên', render: r => staffs.find(s => s.id === r.staffId)?.name ?? '—' },
                {
                    title: 'Trạng thái', dataIndex: 'status',
                    render: s => <Tag color={STATUS_COLORS[s]}>{s}</Tag>
                },
                {
                    title: 'Thao tác',
                    render: (_, r) => (
                        <Space wrap>
                            {(r.status === 'Chờ duyệt') && (
                                <Button size="small" onClick={() => openModal('appointment', null, { ...r, date: r.date })}>Sửa</Button>
                            )}
                            {r.status === 'Chờ duyệt' && (
                                <Button size="small" onClick={() => changeStatus(r.id, 'Xác nhận')}>Duyệt</Button>
                            )}
                            {r.status === 'Xác nhận' && (
                                <Button size="small" type="primary" onClick={() => changeStatus(r.id, 'Hoàn thành')}>Hoàn thành</Button>
                            )}
                            {(r.status === 'Chờ duyệt' || r.status === 'Xác nhận') && (
                                <Popconfirm title="Xác nhận hủy lịch?" onConfirm={() => changeStatus(r.id, 'Hủy')}>
                                    <Button size="small" danger>Hủy</Button>
                                </Popconfirm>
                            )}
                            {r.status === 'Hoàn thành' && !reviews.some(rev => rev.appointmentId === r.id) && (
                                <Button size="small" onClick={() => openModal('review', r)}>Đánh giá</Button>
                            )}
                            {r.status === 'Hoàn thành' && reviews.some(rev => rev.appointmentId === r.id) && (
                                <Tag color="green">Đã đánh giá</Tag>
                            )}
                        </Space>
                    )
                }
            ]}
        />
    </>
);

export default TabLichHen;
