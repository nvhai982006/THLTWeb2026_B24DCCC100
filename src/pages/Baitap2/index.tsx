import React, { useState, useEffect } from 'react';
import { Card, Tabs, Table, Button, Modal, Form, Input, InputNumber, Select, DatePicker, message, Space, Tag } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';

const Baitap2: React.FC = () => {

const [categories, setCategories] = useState<any[]>([]);
const [logs, setLogs] = useState<any[]>([]);
const [goals, setGoals] = useState<any[]>([]);
const [activeTab, setActiveTab] = useState('1');
const [isModalOpen, setIsModalOpen] = useState(false);
const [form] = Form.useForm();

useEffect(() => {
    const c = JSON.parse(localStorage.getItem('study_cats') || '[]');
    const l = JSON.parse(localStorage.getItem('study_logs') || '[]');
    const g = JSON.parse(localStorage.getItem('study_goals') || '[]');
    setCategories(c.length ? c : [{ id: '1', name: 'Toán' }]);

    setLogs(l);
    setGoals(g);
}, []);


const save = (key: string, data: any) => localStorage.setItem(key, JSON.stringify(data));

const handleFinish = (values: any) => {
    const formattedValues = { ...values, id: Date.now().toString() };
    
    if (values.date) formattedValues.date = values.date.format('YYYY-MM-DD');
    if (values.month) formattedValues.month = values.month.format('YYYY-MM');

    if (activeTab === '1') {
    const newData = [...categories, { id: Date.now().toString(), name: values.name }];
    setCategories(newData); save('study_cats', newData);
    } else if (activeTab === '2') {
    const newData = [...logs, formattedValues];
    setLogs(newData); save('study_logs', newData);
    } else {
    const newData = [...goals, formattedValues];
    setGoals(newData); save('study_goals', newData);
    }

    setIsModalOpen(false);
    form.resetFields();
    message.success('Đã thêm thành công!');
};

const handleDelete = (id: string, type: string) => {
    if (type === 'cat') {
        const d = categories.filter(item => item.id !== id);
        setCategories(d); save('study_cats', d);
    } else if (type === 'log') {
        const d = logs.filter(item => item.id !== id);
        setLogs(d); save('study_logs', d);
    } else {
        const d = goals.filter(item => item.id !== id);
        setGoals(d); save('study_goals', d);
    }
    message.info('Đã xóa!');
};

const getGoalProgress = (goal: any) => {
    const total = logs
    .filter(l => l.catId === goal.catId && l.date?.startsWith(goal.month))
    .reduce((sum, curr) => sum + (curr.duration || 0), 0);
    return { total, completed: total >= goal.target };
};

return (
    <Card  title="Quản Lý Học Tập" style={{ margin: 20 }}>
    <Tabs defaultActiveKey="1" onChange={setActiveTab}>
        

        <Tabs.TabPane tab="Môn Học" key="1">
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsModalOpen(true)}>Thêm Môn</Button>
        <Table dataSource={categories} rowKey="id" style={{ marginTop: 10 }} columns={[
            { title: 'Tên môn', dataIndex: 'name' },
            { title: 'Xóa', render: (r) => <Button danger icon={<DeleteOutlined />} onClick={() => handleDelete(r.id, 'cat')} /> }
        ]} />
        </Tabs.TabPane>

        <Tabs.TabPane tab="Lịch Học " key="2">
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsModalOpen(true)}>Ghi Lịch Học</Button>
        <Table dataSource={logs} rowKey="id" style={{ marginTop: 10 }} columns={[
            { title: 'Ngày', dataIndex: 'date' },
            { title: 'Môn', render: (r) => categories.find(c => c.id === r.catId)?.name },
            { title: 'Phút', dataIndex: 'duration' },
            { title: 'Xóa', render: (r) => <Button danger icon={<DeleteOutlined />} onClick={() => handleDelete(r.id, 'log')} /> }
        ]} />
        </Tabs.TabPane>

        <Tabs.TabPane tab="Mục Tiêu" key="3">
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsModalOpen(true)}>Đặt Mục Tiêu</Button>
        <Table dataSource={goals} rowKey="id" style={{ marginTop: 10 }} columns={[
            { title: 'Tháng', dataIndex: 'month' },
            { title: 'Môn', render: (r) => categories.find(c => c.id === r.catId)?.name },
            { title: 'Mục tiêu', dataIndex: 'target', render: (t) => `${t} phút` },
            { title: 'Trạng thái', render: (r) => {
                const { total, completed } = getGoalProgress(r);
                return completed ? <Tag color="green">Đạt ({total}p)</Tag> : <Tag color="orange">Chưa đạt ({total}p)</Tag>
            }},
            { title: 'Xóa', render: (r) => <Button danger icon={<DeleteOutlined />} onClick={() => handleDelete(r.id, 'goal')} /> }
        ]} />
        </Tabs.TabPane>
    </Tabs>

    <Modal title="Thêm thông tin mới" visible={isModalOpen} onCancel={() => setIsModalOpen(false)} onOk={() => form.submit()} destroyOnClose>
        <Form form={form} layout="vertical" onFinish={handleFinish}>
        {activeTab === '1' && (
            <Form.Item name="name" label="Tên môn học" rules={[{ required: true }]}><Input /></Form.Item>
        )}
        {activeTab === '2' && (
            <>
            <Form.Item name="catId" label="Chọn môn" rules={[{ required: true }]}><Select options={categories.map(c => ({ label: c.name, value: c.id }))} /></Form.Item>
            <Form.Item name="date" label="Ngày học" rules={[{ required: true }]}><DatePicker style={{ width: '100%' }} /></Form.Item>
            <Form.Item name="duration" label="Số phút học" rules={[{ required: true }]}><InputNumber min={1} style={{ width: '100%' }} /></Form.Item>
            <Form.Item name="content" label="Nội dung"><Input.TextArea /></Form.Item>
            </>
        )}
        {activeTab === '3' && (
            <>
            <Form.Item name="month" label="Tháng" rules={[{ required: true }]}><DatePicker picker="month" style={{ width: '100%' }} /></Form.Item>
            <Form.Item name="catId" label="Chọn môn" rules={[{ required: true }]}><Select options={categories.map(c => ({ label: c.name, value: c.id }))} /></Form.Item>
            <Form.Item name="target" label="Mục tiêu (phút)" rules={[{ required: true }]}><InputNumber min={1} style={{ width: '100%' }} /></Form.Item>
            </>
        )}
        </Form>
    </Modal>
    </Card>
);
};

export default Baitap2;