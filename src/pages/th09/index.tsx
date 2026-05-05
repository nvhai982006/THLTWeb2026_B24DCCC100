import React, { useState } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import { Tabs, Button, Card } from 'antd';
import { PlusOutlined, AppstoreOutlined, UnorderedListOutlined, DashboardOutlined } from '@ant-design/icons';
import DashboardView from './DashboardView';
import KanbanView from './KanbanView';
import TaskListView from './TaskListView';
import TaskForm from './TaskForm';
import { useTaskModel } from '@/models/th09/useTaskModel';
import { Task } from './types';

const { TabPane } = Tabs;

const TH09Page: React.FC = () => {
    const { tasks, addTask, updateTask, deleteTask, moveTask, stats } = useTaskModel();
    const [isFormVisible, setIsFormVisible] = useState(false);
    const [editingTask, setEditingTask] = useState<Task | null>(null);

    const handleAddTask = () => {
        setEditingTask(null);
        setIsFormVisible(true);
    };

    const handleEditTask = (task: Task) => {
        setEditingTask(task);
        setIsFormVisible(true);
    };

    const handleFormSubmit = (values: any) => {
        if (editingTask) {
            updateTask(editingTask._id, values);
        } else {
            addTask(values);
        }
        setIsFormVisible(false);
    };

    return (
        <PageContainer
            header={{
                title: 'Quản lý công việc cá nhân',
                extra: [
                    <Button key="add" type="primary" icon={<PlusOutlined />} onClick={handleAddTask}>
                        Thêm công việc
                    </Button>,
                ],
            }}
        >
            <Card bordered={false}>
                <Tabs defaultActiveKey="dashboard" tabPosition="top">
                    <TabPane 
                        tab={<span><DashboardOutlined />Dashboard</span>} 
                        key="dashboard"
                    >
                        <DashboardView stats={stats} />
                    </TabPane>
                    <TabPane 
                        tab={<span><AppstoreOutlined />Kanban Board</span>} 
                        key="kanban"
                    >
                        <KanbanView 
                            tasks={tasks} 
                            onMoveTask={moveTask} 
                            onEditTask={handleEditTask} 
                        />
                    </TabPane>
                    <TabPane 
                        tab={<span><UnorderedListOutlined />Danh sách công việc</span>} 
                        key="list"
                    >
                        <TaskListView 
                            tasks={tasks} 
                            onEditTask={handleEditTask} 
                            onDeleteTask={deleteTask} 
                        />
                    </TabPane>
                </Tabs>
            </Card>

            <TaskForm
                visible={isFormVisible}
                onCancel={() => setIsFormVisible(false)}
                onSubmit={handleFormSubmit}
                initialValues={editingTask}
            />
        </PageContainer>
    );
};

export default TH09Page;
