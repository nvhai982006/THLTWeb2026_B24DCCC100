import React, { useState } from 'react';
import { Table, Tag, Space, Button, Input, Select, Popconfirm } from 'antd';
import { EditOutlined, DeleteOutlined, SearchOutlined } from '@ant-design/icons';
import moment from 'moment';
import { Task, TaskStatus } from './types';

const { Option } = Select;

interface TaskListViewProps {
    tasks: Task[];
    onEditTask: (task: Task) => void;
    onDeleteTask: (id: string) => void;
}

const getPriorityColor = (priority: string) => {
    switch (priority) {
        case 'High': return 'red';
        case 'Medium': return 'orange';
        case 'Low': return 'green';
        default: return 'default';
    }
};

const getStatusColor = (status: string) => {
    switch (status) {
        case 'To Do': return 'default';
        case 'In Progress': return 'processing';
        case 'Done': return 'success';
        default: return 'default';
    }
};

const TaskListView: React.FC<TaskListViewProps> = ({ tasks, onEditTask, onDeleteTask }) => {
    const [searchText, setSearchText] = useState('');
    const [statusFilter, setStatusFilter] = useState<TaskStatus | 'All'>('All');

    const filteredTasks = tasks.filter(task => {
        const matchTitle = task.title.toLowerCase().includes(searchText.toLowerCase());
        const matchStatus = statusFilter === 'All' || task.status === statusFilter;
        return matchTitle && matchStatus;
    });

    const columns = [
        {
            title: 'Tên công việc',
            dataIndex: 'title',
            key: 'title',
            render: (text: string) => <a>{text}</a>,
        },
        {
            title: 'Trạng thái',
            dataIndex: 'status',
            key: 'status',
            render: (status: string) => (
                <Tag color={getStatusColor(status)}>
                    {status === 'To Do' ? 'Cần làm' : status === 'In Progress' ? 'Đang làm' : 'Hoàn thành'}
                </Tag>
            ),
        },
        {
            title: 'Mức độ',
            dataIndex: 'priority',
            key: 'priority',
            render: (priority: string) => (
                <Tag color={getPriorityColor(priority)}>
                    {priority === 'High' ? 'Cao' : priority === 'Medium' ? 'Trung bình' : 'Thấp'}
                </Tag>
            ),
        },
        {
            title: 'Hạn chót',
            dataIndex: 'deadline',
            key: 'deadline',
            sorter: (a: Task, b: Task) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime(),
            render: (deadline: string) => moment(deadline).format('DD/MM/YYYY HH:mm'),
        },
        {
            title: 'Tags',
            key: 'tags',
            dataIndex: 'tags',
            render: (tags: string[]) => (
                <>
                    {tags?.map(tag => {
                        return (
                            <Tag key={tag}>
                                {tag}
                            </Tag>
                        );
                    })}
                </>
            ),
        },
        {
            title: 'Hành động',
            key: 'action',
            render: (_: any, record: Task) => (
                <Space size="middle">
                    <Button 
                        type="primary" 
                        icon={<EditOutlined />} 
                        onClick={() => onEditTask(record)} 
                        size="small"
                    />
                    <Popconfirm
                        title="Bạn có chắc chắn muốn xóa công việc này?"
                        onConfirm={() => onDeleteTask(record._id)}
                        okText="Có"
                        cancelText="Không"
                    >
                        <Button 
                            danger 
                            icon={<DeleteOutlined />} 
                            size="small"
                        />
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    return (
        <div style={{ padding: '24px' }}>
            <div style={{ marginBottom: 16, display: 'flex', gap: '16px' }}>
                <Input
                    placeholder="Tìm kiếm công việc..."
                    prefix={<SearchOutlined />}
                    value={searchText}
                    onChange={e => setSearchText(e.target.value)}
                    style={{ width: 250 }}
                />
                <Select
                    value={statusFilter}
                    onChange={setStatusFilter}
                    style={{ width: 150 }}
                >
                    <Option value="All">Tất cả trạng thái</Option>
                    <Option value="To Do">Cần làm</Option>
                    <Option value="In Progress">Đang làm</Option>
                    <Option value="Done">Hoàn thành</Option>
                </Select>
            </div>
            
            <Table 
                columns={columns} 
                dataSource={filteredTasks} 
                rowKey="_id"
                pagination={{ pageSize: 10 }}
            />
        </div>
    );
};

export default TaskListView;
