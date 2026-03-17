import React from 'react';
import { Card, Table, Row, Col, Statistic, Divider } from 'antd';
import { Typography } from 'antd';
import { Appointment, Service, Staff, Review } from './shared';

const { Text } = Typography;

interface Props {
    appointments: Appointment[];
    services: Service[];
    staffs: Staff[];
    reviews: Review[];
}

const TabThongKe: React.FC<Props> = ({ appointments, services, staffs, reviews }) => {
    const completedApps = appointments.filter(a => a.status === 'Hoàn thành');

    const totalRevenue = completedApps.reduce((sum, a) => {
        const svc = services.find(s => s.id === a.serviceId);
        return sum + (svc ? svc.price : 0);
    }, 0);

    const revenueByService = services.map(svc => {
        const count = completedApps.filter(a => a.serviceId === svc.id).length;
        return { ...svc, count, revenue: count * svc.price };
    }).filter(s => s.count > 0);

    const revenueByStaff = staffs.map(st => {
        const staffApps = completedApps.filter(a => a.staffId === st.id);
        const revenue = staffApps.reduce((sum, a) => {
            const svc = services.find(s => s.id === a.serviceId);
            return sum + (svc ? svc.price : 0);
        }, 0);
        const avgRating = (() => {
            const r = reviews.filter(rv => rv.staffId === st.id);
            return r.length ? r.reduce((s, rv) => s + rv.rating, 0) / r.length : 0;
        })();
        return { ...st, count: staffApps.length, revenue, avgRating };
    }).filter(s => s.count > 0);

    const statsByDay = Array.from({ length: 7 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const dateStr = d.toISOString().slice(0, 10);
        const count = appointments.filter(a => a.date === dateStr && a.status !== 'Hủy').length;
        return { date: dateStr, count };
    }).reverse();

    const statsByMonth = Array.from({ length: 6 }, (_, i) => {
        const d = new Date();
        d.setMonth(d.getMonth() - i);
        const m = d.toISOString().slice(0, 7);
        const count = appointments.filter(a => a.date.startsWith(m) && a.status !== 'Hủy').length;
        return { month: m, count };
    }).reverse();

    return (
        <>
            <Row gutter={16} style={{ marginBottom: 20 }}>
                <Col span={6}>
                    <Card><Statistic title="Tổng lịch hẹn" value={appointments.length} suffix="lịch" /></Card>
                </Col>
                <Col span={6}>
                    <Card>
                        <Statistic title="Hoàn thành" value={completedApps.length} valueStyle={{ color: '#3f8600' }} suffix="lịch" />
                    </Card>
                </Col>
                <Col span={6}>
                    <Card>
                        <Statistic title="Đã hủy" value={appointments.filter(a => a.status === 'Hủy').length} valueStyle={{ color: '#cf1322' }} suffix="lịch" />
                    </Card>
                </Col>
                <Col span={6}>
                    <Card>
                        <Statistic title="Tổng doanh thu" value={totalRevenue} suffix="VNĐ" valueStyle={{ color: '#1677ff' }} formatter={v => Number(v).toLocaleString()} />
                    </Card>
                </Col>
            </Row>

            <Row gutter={16}>
                <Col span={12}>
                    <Card title="Lịch hẹn theo ngày (7 ngày gần nhất)" size="small">
                        <Table dataSource={statsByDay} rowKey="date" size="small" pagination={false}
                            columns={[{ title: 'Ngày', dataIndex: 'date' }, { title: 'Số lịch hẹn', dataIndex: 'count' }]}
                        />
                    </Card>
                </Col>
                <Col span={12}>
                    <Card title="Lịch hẹn theo tháng (6 tháng gần nhất)" size="small">
                        <Table dataSource={statsByMonth} rowKey="month" size="small" pagination={false}
                            columns={[{ title: 'Tháng', dataIndex: 'month' }, { title: 'Số lịch hẹn', dataIndex: 'count' }]}
                        />
                    </Card>
                </Col>
            </Row>

            <Divider />

            <Row gutter={16}>
                <Col span={12}>
                    <Card title="Doanh thu theo Dịch vụ" size="small">
                        <Table dataSource={revenueByService} rowKey="id" size="small" pagination={false}
                            locale={{ emptyText: 'Chưa có dữ liệu hoàn thành' }}
                            columns={[
                                { title: 'Dịch vụ', dataIndex: 'name' },
                                { title: 'Số lịch HT', dataIndex: 'count' },
                                { title: 'Doanh thu (VNĐ)', dataIndex: 'revenue', render: v => <Text strong style={{ color: '#1677ff' }}>{v.toLocaleString()}</Text> }
                            ]}
                        />
                    </Card>
                </Col>
                <Col span={12}>
                    <Card title="Doanh thu theo Nhân viên" size="small">
                        <Table dataSource={revenueByStaff} rowKey="id" size="small" pagination={false}
                            locale={{ emptyText: 'Chưa có dữ liệu hoàn thành' }}
                            columns={[
                                { title: 'Nhân viên', dataIndex: 'name' },
                                { title: 'Số lịch HT', dataIndex: 'count' },
                                { title: 'Điểm TB', render: (_, r) => r.avgRating > 0 ? r.avgRating.toFixed(1) : '—' },
                                { title: 'Doanh thu (VNĐ)', dataIndex: 'revenue', render: v => <Text strong style={{ color: '#1677ff' }}>{v.toLocaleString()}</Text> }
                            ]}
                        />
                    </Card>
                </Col>
            </Row>
        </>
    );
};

export default TabThongKe;
