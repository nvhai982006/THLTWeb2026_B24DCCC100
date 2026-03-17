import React from 'react';
import { Table, Button } from 'antd';
import { Typography } from 'antd';
import { Rate } from 'antd';
import { Review, Appointment, Staff, Service } from './shared';

const { Text } = Typography;

interface Props {
    reviews: Review[];
    appointments: Appointment[];
    staffs: Staff[];
    services: Service[];
    openModal: (type: string, item?: any) => void;
}

const TabDanhGia: React.FC<Props> = ({ reviews, appointments, staffs, services, openModal }) => (
    <Table<Review>
        dataSource={reviews}
        rowKey="id"
        pagination={{ pageSize: 8 }}
        columns={[
            {
                title: 'Khách hàng',
                render: r => appointments.find(a => a.id === r.appointmentId)?.customerName ?? '—'
            },
            {
                title: 'Nhân viên',
                render: r => staffs.find(s => s.id === r.staffId)?.name ?? '—'
            },
            {
                title: 'Dịch vụ',
                render: r => services.find(s => s.id === r.serviceId)?.name ?? '—'
            },
            {
                title: 'Điểm',
                dataIndex: 'rating',
                render: rate => <Rate disabled value={rate} style={{ fontSize: 14 }} />
            },
            { title: 'Nhận xét', dataIndex: 'comment' },
            {
                title: 'Phản hồi nhân viên',
                dataIndex: 'reply',
                render: (rep, r) => rep
                    ? <Text italic>"{rep}"</Text>
                    : <Button size="small" onClick={() => openModal('reply', r)}>Viết phản hồi</Button>
            }
        ]}
    />
);

export default TabDanhGia;
