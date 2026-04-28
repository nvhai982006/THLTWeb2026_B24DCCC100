import React, { useState } from 'react';
import { Card, Menu } from 'antd';
import {
    DashboardOutlined,
    CalendarOutlined,
    HeartOutlined,
    FlagOutlined,
    BookOutlined
} from '@ant-design/icons';
import DashboardView from '@/pages/th08/DashboardView';
import WorkoutLogView from '@/pages/th08/WorkoutLogView';
import HealthLogView from '@/pages/th08/HealthLogView';
import GoalManagementView from '@/pages/th08/GoalManagementView';
import ExerciseLibraryView from '@/pages/th08/ExerciseLibraryView';

type ViewState = 'DASHBOARD' | 'WORKOUT' | 'HEALTH' | 'GOAL' | 'EXERCISE';

const FitnessApp: React.FC = () => {
    const [currentView, setCurrentView] = useState<ViewState>('DASHBOARD');


    const handleMenuClick = (e: any) => {
        setCurrentView(e.key as ViewState);
    };

    const renderContent = () => {
        switch (currentView) {
            case 'DASHBOARD':
                return <DashboardView />;
            case 'WORKOUT':
                return <WorkoutLogView />;
            case 'HEALTH':
                return <HealthLogView />;
            case 'GOAL':
                return <GoalManagementView />;
            case 'EXERCISE':
                return <ExerciseLibraryView />;
            default:
                return null;
        }
    };

    return (
        <Card style={{ margin: 20, minHeight: '80vh' }} bodyStyle={{ padding: 0 }}>
            <Menu
                mode="horizontal"
                selectedKeys={[currentView]}
                onClick={handleMenuClick}
                style={{ marginBottom: 24, padding: '0 24px' }}
            >
                <Menu.Item key="DASHBOARD" icon={<DashboardOutlined />}>Dashboard</Menu.Item>
                <Menu.Item key="WORKOUT" icon={<CalendarOutlined />}>Nhật ký tập luyện</Menu.Item>
                <Menu.Item key="HEALTH" icon={<HeartOutlined />}>Chỉ số sức khỏe</Menu.Item>
                <Menu.Item key="GOAL" icon={<FlagOutlined />}>Quản lý mục tiêu</Menu.Item>
                <Menu.Item key="EXERCISE" icon={<BookOutlined />}>Thư viện bài tập</Menu.Item>
            </Menu>
            <div style={{ padding: '0 24px 24px' }}>
                {renderContent()}
            </div>
        </Card>
    );
};

export default FitnessApp;
