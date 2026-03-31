import React from 'react';
import { Card, Row, Col, Statistic } from 'antd';
import Chart from 'react-apexcharts';
import { Application, Club } from './shared';

interface Props {
    clubs: Club[];
    applications: Application[];
}

const TabBaoCao: React.FC<Props> = ({ clubs, applications }) => {
    const totalClubs = clubs.length;
    const pending = applications.filter(a => a.status === 'Pending').length;
    const approved = applications.filter(a => a.status === 'Approved').length;
    const rejected = applications.filter(a => a.status === 'Rejected').length;

    const categories = clubs.map(c => c.name);
    
    const pendingData = clubs.map(c => applications.filter(a => a.clubId === c.id && a.status === 'Pending').length);
    const approvedData = clubs.map(c => applications.filter(a => a.clubId === c.id && a.status === 'Approved').length);
    const rejectedData = clubs.map(c => applications.filter(a => a.clubId === c.id && a.status === 'Rejected').length);

    const chartOptions: any = {
        chart: { type: 'bar', height: 350 },
        plotOptions: { bar: { horizontal: false, columnWidth: '55%', endingShape: 'rounded' } },
        dataLabels: { enabled: false },
        stroke: { show: true, width: 2, colors: ['transparent'] },
        xaxis: { categories },
        yaxis: { title: { text: 'Số lượng (đơn)' } },
        fill: { opacity: 1 },
        colors: ['#faad14', '#52c41a', '#f5222d'],
        tooltip: {
            y: { formatter: function (val: number) { return val + " đơn" } }
        }
    };

    const series = [
        { name: 'Pending', data: pendingData },
        { name: 'Approved', data: approvedData },
        { name: 'Rejected', data: rejectedData },
    ];

    return (
        <Card title="Báo cáo & Thống kê">
            <Row gutter={16}>
                <Col span={6}>
                    <Card><Statistic title="Tổng số CLB" value={totalClubs} /></Card>
                </Col>
                <Col span={6}>
                    <Card><Statistic title="Đơn Pending" value={pending} valueStyle={{ color: '#faad14' }} /></Card>
                </Col>
                <Col span={6}>
                    <Card><Statistic title="Đơn Approved" value={approved} valueStyle={{ color: '#52c41a' }} /></Card>
                </Col>
                <Col span={6}>
                    <Card><Statistic title="Đơn Rejected" value={rejected} valueStyle={{ color: '#f5222d' }} /></Card>
                </Col>
            </Row>

            <div style={{ marginTop: 24 }}>
                <Card title="Thống kê đơn đăng ký theo từng CLB">
                    {(typeof window !== 'undefined') && <Chart options={chartOptions} series={series} type="bar" height={350} />}
                </Card>
            </div>
        </Card>
    );
};

export default TabBaoCao;
