import React, { useState, useEffect } from 'react';
import { Card, Tabs, Table, Button, Modal, Form, Input, InputNumber, Select, message, Space, Tag } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';

const Baitap2: React.FC = () => {
    const [blocks, setBlocks] = useState<any[]>([]);
    const [subjects, setSubjects] = useState<any[]>([]);
    const [questions, setQuestions] = useState<any[]>([]);
    const [exams, setExams] = useState<any[]>([]);

    const [activeTab, setActiveTab] = useState('1');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [form] = Form.useForm();

    useEffect(() => {
        setBlocks(JSON.parse(localStorage.getItem('exam_blocks') || '[]'));
        setSubjects(JSON.parse(localStorage.getItem('exam_subjects') || '[]'));
        setQuestions(JSON.parse(localStorage.getItem('exam_questions') || '[]'));
        setExams(JSON.parse(localStorage.getItem('exam_exams') || '[]'));
    }, []);

    const save = (key: string, data: any) => localStorage.setItem(key, JSON.stringify(data));

    const handleFinish = (values: any) => {
        const id = Date.now().toString();

        if (activeTab === '1') {
            const newData = [...blocks, { id, ...values }];
            setBlocks(newData); save('exam_blocks', newData);
            message.success('Thêm khối kiến thức thành công!');
            
        } else if (activeTab === '2') {
            const newData = [...subjects, { id, ...values }];
            setSubjects(newData); save('exam_subjects', newData);
            message.success('Thêm môn học thành công!');

        } else if (activeTab === '3') {
            const newData = [...questions, { id, ...values }];
            setQuestions(newData); save('exam_questions', newData);
            message.success('Thêm câu hỏi thành công!');

        } else if (activeTab === '4') {
            const { examName, subjectId, blockId, easy = 0, medium = 0, hard = 0, veryHard = 0 } = values;
            const pool = questions.filter(q => q.subjectId === subjectId && q.blockId === blockId);
            const easyPool = pool.filter(q => q.difficulty === 'Dễ');
            const medPool = pool.filter(q => q.difficulty === 'Trung bình');
            const hardPool = pool.filter(q => q.difficulty === 'Khó');
            const vHardPool = pool.filter(q => q.difficulty === 'Rất khó');

            if (easyPool.length < easy || medPool.length < medium || hardPool.length < hard || vHardPool.length < veryHard) {
                message.error('Ngân hàng không đủ số lượng câu hỏi để tạo cấu trúc đề này!');
                return;
            }

            const pickRandom = (arr: any[], n: number) => [...arr].sort(() => 0.5 - Math.random()).slice(0, n);

            const selectedQuestions = [
                ...pickRandom(easyPool, easy),
                ...pickRandom(medPool, medium),
                ...pickRandom(hardPool, hard),
                ...pickRandom(vHardPool, veryHard)
            ];

            const newExam = {
                id,
                examName,
                subjectName: subjects.find(s => s.id === subjectId)?.name,
                structure: `Dễ: ${easy}, TB: ${medium}, Khó: ${hard}, Rất khó: ${veryHard}`,
                totalQuestions: selectedQuestions.length,
                questions: selectedQuestions
            };

            const newData = [...exams, newExam];
            setExams(newData); save('exam_exams', newData);
            message.success('Đã sinh đề thi tự động thành công!');
        }

        setIsModalOpen(false);
        form.resetFields();
    };

    const handleDelete = (id: string, type: string) => {
        if (confirm("Bạn có chắc chắn muốn xóa không?")) {
            if (type === 'block') {
                const d = blocks.filter(item => item.id !== id);
                setBlocks(d); save('exam_blocks', d);
            } else if (type === 'subject') {
                const d = subjects.filter(item => item.id !== id);
                setSubjects(d); save('exam_subjects', d);
            } else if (type === 'question') {
                const d = questions.filter(item => item.id !== id);
                setQuestions(d); save('exam_questions', d);
            } else {
                const d = exams.filter(item => item.id !== id);
                setExams(d); save('exam_exams', d);
            }
        }
    };

    return (
        <Card title="Bài 2: Hệ Thống Quản Lý Ngân Hàng Câu Hỏi" style={{ margin: 20 }}>
            <Tabs defaultActiveKey="1" activeKey={activeTab} onChange={setActiveTab}>
                
                <Tabs.TabPane tab="1. Khối kiến thức" key="1">
                    <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsModalOpen(true)}>Thêm Khối KT</Button>
                    <Table dataSource={blocks} rowKey="id" style={{ marginTop: 10 }} columns={[
                        { title: 'Tên khối kiến thức', dataIndex: 'name' },
                        { title: 'Xóa', render: (r) => <Button danger icon={<DeleteOutlined />} onClick={() => handleDelete(r.id, 'block')} /> }
                    ]} />
                </Tabs.TabPane>

                <Tabs.TabPane tab="2. Môn học" key="2">
                    <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsModalOpen(true)}>Thêm Môn học</Button>
                    <Table dataSource={subjects} rowKey="id" style={{ marginTop: 10 }} columns={[
                        { title: 'Mã môn', dataIndex: 'code', render: (t) => <b>{t}</b> },
                        { title: 'Tên môn học', dataIndex: 'name' },
                        { title: 'Số tín chỉ', dataIndex: 'credits' },
                        { title: 'Xóa', render: (r) => <Button danger icon={<DeleteOutlined />} onClick={() => handleDelete(r.id, 'subject')} /> }
                    ]} />
                </Tabs.TabPane>

                <Tabs.TabPane tab="3. Ngân hàng câu hỏi" key="3">
                    <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsModalOpen(true)}>Thêm Câu hỏi vào Ngân hàng</Button>
                    <Table dataSource={questions} rowKey="id" style={{ marginTop: 10 }} columns={[
                        { title: 'Mã CH', dataIndex: 'code' },
                        { title: 'Môn học', render: (r) => subjects.find(s => s.id === r.subjectId)?.name },
                        { title: 'Khối KT', render: (r) => blocks.find(b => b.id === r.blockId)?.name },
                        { title: 'Mức độ', dataIndex: 'difficulty', render: (d) => {
                            const colors: any = { 'Dễ': 'green', 'Trung bình': 'blue', 'Khó': 'orange', 'Rất khó': 'red' };
                            return <Tag color={colors[d]}>{d}</Tag>;
                        }},
                        { title: 'Nội dung', dataIndex: 'content', ellipsis: true },
                        { title: 'Xóa', render: (r) => <Button danger icon={<DeleteOutlined />} onClick={() => handleDelete(r.id, 'question')} /> }
                    ]} />
                </Tabs.TabPane>

                <Tabs.TabPane tab="4. Quản lý đề thi" key="4">
                    <Button type="primary" style={{ backgroundColor: '#CC0D00' }} icon={<PlusOutlined />} onClick={() => setIsModalOpen(true)}>
                        Sinh đề thi tự động
                    </Button>
                    <Table dataSource={exams} rowKey="id" style={{ marginTop: 10 }} columns={[
                        { title: 'Tên đề thi', dataIndex: 'examName', render: (t) => <b>{t}</b> },
                        { title: 'Môn học', dataIndex: 'subjectName' },
                        { title: 'Cấu trúc', dataIndex: 'structure' },
                        { title: 'Tổng số câu', dataIndex: 'totalQuestions', render: (t) => `${t} câu` },
                        { title: 'Xóa', render: (r) => <Button danger icon={<DeleteOutlined />} onClick={() => handleDelete(r.id, 'exam')} /> }
                    ]} />
                </Tabs.TabPane>
            </Tabs>

            <Modal 
                title={
                    activeTab === '1' ? "Thêm Khối kiến thức" : 
                    activeTab === '2' ? "Thêm Môn học" : 
                    activeTab === '3' ? "Thêm Câu hỏi mới" : "Tạo Cấu trúc Đề thi"
                } 
                visible={isModalOpen} 
                onCancel={() => { setIsModalOpen(false); form.resetFields(); }} 
                onOk={() => form.submit()} 
                destroyOnClose
                width={activeTab === '4' ? 600 : 520}
            >
                <Form form={form} layout="vertical" onFinish={handleFinish}>
                    {activeTab === '1' && (
                        <Form.Item name="name" label="Tên khối kiến thức (VD: Tổng quan, Chuyên sâu...)" rules={[{ required: true }]}><Input /></Form.Item>
                    )}
                    {activeTab === '2' && (
                        <>
                            <Form.Item name="code" label="Mã môn học" rules={[{ required: true }]}><Input /></Form.Item>
                            <Form.Item name="name" label="Tên môn học" rules={[{ required: true }]}><Input /></Form.Item>
                            <Form.Item name="credits" label="Số tín chỉ" rules={[{ required: true }]}><InputNumber min={1} style={{ width: '100%' }} /></Form.Item>
                        </>
                    )}
                    {activeTab === '3' && (
                        <>
                            <Space style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                                <Form.Item name="code" label="Mã câu hỏi" rules={[{ required: true }]}><Input /></Form.Item>
                                <Form.Item name="difficulty" label="Độ khó" rules={[{ required: true }]}>
                                    <Select style={{ width: 150 }} options={[
                                        { label: 'Dễ', value: 'Dễ' }, { label: 'Trung bình', value: 'Trung bình' },
                                        { label: 'Khó', value: 'Khó' }, { label: 'Rất khó', value: 'Rất khó' }
                                    ]} />
                                </Form.Item>
                            </Space>
                            <Form.Item name="subjectId" label="Thuộc Môn học" rules={[{ required: true }]}>
                                <Select options={subjects.map(s => ({ label: s.name, value: s.id }))} />
                            </Form.Item>
                            <Form.Item name="blockId" label="Thuộc Khối kiến thức" rules={[{ required: true }]}>
                                <Select options={blocks.map(b => ({ label: b.name, value: b.id }))} />
                            </Form.Item>
                            <Form.Item name="content" label="Nội dung câu hỏi" rules={[{ required: true }]}><Input.TextArea rows={4} /></Form.Item>
                        </>
                    )}
                    {activeTab === '4' && (
                        <>
                            <Form.Item name="examName" label="Tên đề thi" rules={[{ required: true }]}><Input placeholder="VD: Đề thi Giữa kỳ C++" /></Form.Item>
                            <Space style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                                <Form.Item name="subjectId" label="Môn học" rules={[{ required: true }]} style={{ width: 250 }}>
                                    <Select options={subjects.map(s => ({ label: s.name, value: s.id }))} />
                                </Form.Item>
                                <Form.Item name="blockId" label="Phạm vi Khối kiến thức" rules={[{ required: true }]} style={{ width: 250 }}>
                                    <Select options={blocks.map(b => ({ label: b.name, value: b.id }))} />
                                </Form.Item>
                            </Space>
                            
                            <p style={{ fontWeight: 'bold', marginTop: 10 }}>Cấu trúc đề (Nhập số lượng câu cho mỗi độ khó):</p>
                            <Space style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <Form.Item name="easy" label="Dễ" initialValue={0}><InputNumber min={0} /></Form.Item>
                                <Form.Item name="medium" label="Trung bình" initialValue={0}><InputNumber min={0} /></Form.Item>
                                <Form.Item name="hard" label="Khó" initialValue={0}><InputNumber min={0} /></Form.Item>
                                <Form.Item name="veryHard" label="Rất khó" initialValue={0}><InputNumber min={0} /></Form.Item>
                            </Space>
                        </>
                    )}
                </Form>
            </Modal>
        </Card>
    );
};

export default Baitap2;