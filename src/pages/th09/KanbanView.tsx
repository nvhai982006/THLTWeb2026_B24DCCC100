import React from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';
import { Card, Typography, Tag } from 'antd';
import { ClockCircleOutlined } from '@ant-design/icons';
import moment from 'moment';
import { Task, TaskStatus } from './types';

const { Title, Text } = Typography;

interface KanbanViewProps {
    tasks: Task[];
    onMoveTask: (id: string, newStatus: TaskStatus) => void;
    onEditTask: (task: Task) => void;
}

const COLUMNS: { id: TaskStatus; title: string; color: string }[] = [
    { id: 'To Do', title: 'Cần làm', color: '#f0f2f5' },
    { id: 'In Progress', title: 'Đang làm', color: '#e6f7ff' },
    { id: 'Done', title: 'Hoàn thành', color: '#f6ffed' },
];

const getPriorityColor = (priority: string) => {
    switch (priority) {
        case 'High': return 'red';
        case 'Medium': return 'orange';
        case 'Low': return 'green';
        default: return 'default';
    }
};

const KanbanView: React.FC<KanbanViewProps> = ({ tasks, onMoveTask, onEditTask }) => {
    const handleDragEnd = (result: DropResult) => {
        const { destination, source, draggableId } = result;

        if (!destination) {
            return;
        }

        if (destination.droppableId === source.droppableId && destination.index === source.index) {
            return;
        }

        onMoveTask(draggableId, destination.droppableId as TaskStatus);
    };

    return (
        <div style={{ padding: '24px' }}>
            <DragDropContext onDragEnd={handleDragEnd}>
                <div style={{ display: 'flex', gap: '24px', overflowX: 'auto', minHeight: 'calc(100vh - 250px)' }}>
                    {COLUMNS.map(column => {
                        const columnTasks = tasks.filter(t => t.status === column.id);

                        return (
                            <div key={column.id} style={{ flex: 1, minWidth: '300px', backgroundColor: column.color, padding: '16px', borderRadius: '8px', display: 'flex', flexDirection: 'column' }}>
                                <Title level={4} style={{ marginBottom: '16px' }}>
                                    {column.title} <Tag>{columnTasks.length}</Tag>
                                </Title>

                                <Droppable droppableId={column.id}>
                                    {(provided) => (
                                        <div
                                            ref={provided.innerRef}
                                            {...provided.droppableProps}
                                            style={{ flexGrow: 1, minHeight: '100px' }}
                                        >
                                            {columnTasks.map((task, index) => (
                                                <Draggable key={task._id} draggableId={task._id} index={index}>
                                                    {(provided) => (
                                                        <div
                                                            ref={provided.innerRef}
                                                            {...provided.draggableProps}
                                                            {...provided.dragHandleProps}
                                                            style={{
                                                                userSelect: 'none',
                                                                marginBottom: '16px',
                                                                ...provided.draggableProps.style
                                                            }}
                                                        >
                                                            <Card
                                                                size="small"
                                                                hoverable
                                                                onClick={() => onEditTask(task)}
                                                                style={{ borderRadius: '8px', boxShadow: '0 1px 2px rgba(0,0,0,0.1)' }}
                                                            >
                                                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                                                    <Text strong>{task.title}</Text>
                                                                </div>
                                                                <div style={{ marginBottom: '8px' }}>
                                                                    <Tag color={getPriorityColor(task.priority)}>
                                                                        {task.priority === 'High' ? 'Cao' : task.priority === 'Medium' ? 'Trung bình' : 'Thấp'}
                                                                    </Tag>
                                                                </div>
                                                                <div style={{ color: '#8c8c8c', fontSize: '12px' }}>
                                                                    <ClockCircleOutlined style={{ marginRight: '4px' }} />
                                                                    {moment(task.deadline).format('DD/MM/YYYY HH:mm')}
                                                                </div>
                                                            </Card>
                                                        </div>
                                                    )}
                                                </Draggable>
                                            ))}
                                            {provided.placeholder}
                                        </div>
                                    )}
                                </Droppable>
                            </div>
                        );
                    })}
                </div>
            </DragDropContext>
        </div>
    );
};

export default KanbanView;
