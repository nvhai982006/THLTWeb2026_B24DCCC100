import React, { useEffect, useState } from 'react';
import { Row, Col, Card, Statistic, Timeline, Spin } from 'antd';
import { FireOutlined, CalendarOutlined, TrophyOutlined, AimOutlined } from '@ant-design/icons';
import { useModel } from 'umi';
import Chart from 'react-apexcharts';
import moment from 'moment';

const DashboardView: React.FC = () => {
    const { getAllModel: getWorkouts } = useModel('th08.workout' as any);
    const { getAllModel: getHealthMetrics } = useModel('th08.health' as any);
    const { getAllModel: getGoals } = useModel('th08.goal' as any);

    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        totalWorkouts: 0,
        totalCalories: 0,
        streak: 0,
        goalCompletion: 0,
    });
    const [recentWorkouts, setRecentWorkouts] = useState<any[]>([]);
    
    const [barChartData, setBarChartData] = useState<any[]>([]);
    const [lineChartData, setLineChartData] = useState<{categories: string[], series: any[]}>({categories: [], series: []});

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [workouts, healthMetrics, goals] = await Promise.all([
                getWorkouts(),
                getHealthMetrics(),
                getGoals()
            ]);

            const currentMonth = moment().format('YYYY-MM');
            const thisMonthWorkouts = workouts.filter((w: any) => w.date && w.date.startsWith(currentMonth));
            
            const totalWorkouts = thisMonthWorkouts.length;
            const totalCalories = thisMonthWorkouts.reduce((sum: number, w: any) => sum + (Number(w.calories) || 0), 0);
            
            let streak = 0;
            const dates = workouts.map((w: any) => w.date).filter(Boolean).sort((a: any, b: any) => b.localeCompare(a));
            const uniqueDates = Array.from(new Set(dates));
            let currentCheckDate = moment();
            for (const d of uniqueDates) {
                if (d === currentCheckDate.format('YYYY-MM-DD')) {
                    streak++;
                    currentCheckDate.subtract(1, 'day');
                } else if (d === moment().subtract(1, 'day').format('YYYY-MM-DD') && streak === 0) {
                     streak++;
                     currentCheckDate = moment().subtract(2, 'day');
                } else {
                    break;
                }
            }

            let goalCompletion = 0;
            if (goals.length > 0) {
                const achieved = goals.filter((g: any) => g.status === 'Achieved').length;
                goalCompletion = Math.round((achieved / goals.length) * 100);
            }

            setStats({ totalWorkouts, totalCalories, streak, goalCompletion });

            setRecentWorkouts(
                workouts
                    .sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime())
                    .slice(0, 5)
            );

            const weekCounts = [0, 0, 0, 0];
            thisMonthWorkouts.forEach((w: any) => {
                const day = moment(w.date).date();
                if (day <= 7) weekCounts[0]++;
                else if (day <= 14) weekCounts[1]++;
                else if (day <= 21) weekCounts[2]++;
                else weekCounts[3]++;
            });
            setBarChartData([{ name: 'Buổi tập', data: weekCounts }]);

            const sortedHealth = healthMetrics.sort((a: any, b: any) => new Date(a.date).getTime() - new Date(b.date).getTime());
            const weightCategories = sortedHealth.map((h: any) => moment(h.date).format('DD/MM'));
            const weightSeries = [{ name: 'Cân nặng (kg)', data: sortedHealth.map((h: any) => h.weight) }];
            setLineChartData({ categories: weightCategories, series: weightSeries });

        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}><Spin size="large" /></div>;

    return (
        <div>
            <Row gutter={[16, 16]}>
                <Col span={6}>
                    <Card>
                        <Statistic
                            title="Buổi tập (Tháng này)"
                            value={stats.totalWorkouts}
                            prefix={<CalendarOutlined style={{ color: '#1890ff' }} />}
                        />
                    </Card>
                </Col>
                <Col span={6}>
                    <Card>
                        <Statistic
                            title="Calo đã đốt (Tháng này)"
                            value={stats.totalCalories}
                            prefix={<FireOutlined style={{ color: '#ff4d4f' }} />}
                            suffix="kcal"
                        />
                    </Card>
                </Col>
                <Col span={6}>
                    <Card>
                        <Statistic
                            title="Streak (Ngày liên tiếp)"
                            value={stats.streak}
                            prefix={<TrophyOutlined style={{ color: '#faad14' }} />}
                            suffix="ngày"
                        />
                    </Card>
                </Col>
                <Col span={6}>
                    <Card>
                        <Statistic
                            title="Hoàn thành mục tiêu"
                            value={stats.goalCompletion}
                            prefix={<AimOutlined style={{ color: '#52c41a' }} />}
                            suffix="%"
                        />
                    </Card>
                </Col>
            </Row>

            <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
                <Col span={16}>
                    <Card title="Thống kê buổi tập trong tháng">
                        <Chart
                            options={{
                                chart: { type: 'bar' },
                                xaxis: { categories: ['Tuần 1', 'Tuần 2', 'Tuần 3', 'Tuần 4'] },
                                colors: ['#1890ff']
                            }}
                            series={barChartData}
                            type="bar"
                            height={300}
                        />
                    </Card>
                    <Card title="Sự thay đổi cân nặng" style={{ marginTop: 16 }}>
                        <Chart
                            options={{
                                chart: { type: 'line' },
                                xaxis: { categories: lineChartData.categories },
                                stroke: { curve: 'smooth' },
                                colors: ['#52c41a']
                            }}
                            series={lineChartData.series}
                            type="line"
                            height={300}
                        />
                    </Card>
                </Col>
                <Col span={8}>
                    <Card title="5 buổi tập gần nhất" style={{ height: '100%' }}>
                        {recentWorkouts.length > 0 ? (
                            <Timeline>
                                {recentWorkouts.map((w: any) => (
                                    <Timeline.Item 
                                        key={w._id} 
                                        color={w.status === 'Completed' ? 'green' : 'red'}
                                    >
                                        <p style={{ fontWeight: 'bold', margin: 0 }}>{w.type} - {moment(w.date).format('DD/MM/YYYY')}</p>
                                        <p style={{ margin: 0 }}>{w.duration} phút | {w.calories} kcal</p>
                                        <p style={{ margin: 0, color: '#8c8c8c' }}>Trạng thái: {w.status}</p>
                                    </Timeline.Item>
                                ))}
                            </Timeline>
                        ) : (
                            <p>Chưa có dữ liệu buổi tập.</p>
                        )}
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default DashboardView;
