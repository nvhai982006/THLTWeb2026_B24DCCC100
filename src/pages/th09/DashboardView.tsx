import React from 'react';
import { Card, Col, Row, Statistic } from 'antd';
interface DashboardViewProps {
    stats: {
        total: number;
        completed: number;
        overdue: number;
    };
}

const DashboardView: React.FC<DashboardViewProps> = ({ stats }) => {
    return (
        <div style={{ padding: '24px' }}>
            <Row gutter={[16, 16]}>
                <Col xs={24} sm={8}>
                    <Card>
                        <Statistic
                            title="Tổng số công việc"
                            value={stats.total}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={8}>
                    <Card>
                        <Statistic
                            title="Đã hoàn thành"
                            value={stats.completed}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={8}>
                    <Card>
                        <Statistic
                            title="Quá hạn"
                            value={stats.overdue}
                        />
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default DashboardView;
