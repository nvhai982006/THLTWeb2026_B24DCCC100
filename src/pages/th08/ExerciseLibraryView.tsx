import React, { useEffect, useState } from 'react';
import { Card, Row, Col, Input, Select, Button, Modal, Form, InputNumber, Popconfirm, Tag, Spin } from 'antd';
import { useModel } from 'umi';
import { SearchOutlined, PlusOutlined, EditOutlined, DeleteOutlined, InfoCircleOutlined } from '@ant-design/icons';

const ExerciseLibraryView: React.FC = () => {
    const { danhSach, getModel, loading, deleteModel, postModel, putModel } = useModel('th08.exercise' as any);

    const [searchText, setSearchText] = useState('');
    const [filterMuscle, setFilterMuscle] = useState<string | null>(null);
    const [filterDifficulty, setFilterDifficulty] = useState<string | null>(null);

    const [isFormVisible, setIsFormVisible] = useState(false);
    const [isDetailVisible, setIsDetailVisible] = useState(false);
    const [currentExercise, setCurrentExercise] = useState<any>(null);
    const [form] = Form.useForm();

    useEffect(() => {
        getModel();
    }, []);

    const handleOpenForm = (exercise?: any) => {
        if (exercise) {
            setCurrentExercise(exercise);
            form.setFieldsValue(exercise);
        } else {
            setCurrentExercise(null);
            form.resetFields();
        }
        setIsFormVisible(true);
    };

    const handleSave = async (values: any) => {
        if (currentExercise) {
            await putModel(currentExercise._id, values);
        } else {
            await postModel(values);
        }
        setIsFormVisible(false);
    };

    const handleOpenDetail = (exercise: any) => {
        setCurrentExercise(exercise);
        setIsDetailVisible(true);
    };

    const filteredData = danhSach.filter((ex: any) => {
        const matchName = ex.name?.toLowerCase().includes(searchText.toLowerCase());
        const matchMuscle = filterMuscle ? ex.muscleGroup === filterMuscle : true;
        const matchDiff = filterDifficulty ? ex.difficulty === filterDifficulty : true;
        return matchName && matchMuscle && matchDiff;
    });

    const getDifficultyColor = (diff: string) => {
        if (diff === 'Easy') return 'green';
        if (diff === 'Medium') return 'gold';
        if (diff === 'Hard') return 'red';
        return 'default';
    };

    return (
        <div>
            <div style={{ marginBottom: 16, display: 'flex', gap: 16, justifyContent: 'space-between', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', gap: 16 }}>
                    <Input
                        placeholder="Tìm kiếm bài tập..."
                        prefix={<SearchOutlined />}
                        value={searchText}
                        onChange={e => setSearchText(e.target.value)}
                        style={{ width: 250 }}
                        allowClear
                    />
                    <Select
                        placeholder="Nhóm cơ"
                        style={{ width: 150 }}
                        allowClear
                        onChange={val => setFilterMuscle(val)}
                    >
                        {['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core', 'Full Body'].map(m => (
                            <Select.Option key={m} value={m}>{m}</Select.Option>
                        ))}
                    </Select>
                    <Select
                        placeholder="Độ khó"
                        style={{ width: 120 }}
                        allowClear
                        onChange={val => setFilterDifficulty(val)}
                    >
                        <Select.Option value="Easy">Dễ</Select.Option>
                        <Select.Option value="Medium">Trung bình</Select.Option>
                        <Select.Option value="Hard">Khó</Select.Option>
                    </Select>
                </div>
                <Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpenForm()}>
                    Thêm bài tập
                </Button>
            </div>

            <Spin spinning={loading}>
                <Row gutter={[16, 16]}>
                    {filteredData.map((ex: any) => (
                        <Col span={8} key={ex._id}>
                            <Card
                                hoverable
                                actions={[
                                    <InfoCircleOutlined key="info" onClick={() => handleOpenDetail(ex)} />,
                                    <EditOutlined key="edit" onClick={() => handleOpenForm(ex)} />,
                                    <Popconfirm key="delete" title="Xóa bài tập này?" onConfirm={() => deleteModel(ex._id)}>
                                        <DeleteOutlined style={{ color: 'red' }} />
                                    </Popconfirm>
                                ]}
                            >
                                <Card.Meta
                                    title={ex.name}
                                    description={
                                        <div style={{ minHeight: 60 }}>
                                            <div style={{ marginBottom: 8 }}>
                                                <Tag color="blue">{ex.muscleGroup}</Tag>
                                                <Tag color={getDifficultyColor(ex.difficulty)}>
                                                    {ex.difficulty === 'Easy' ? 'Dễ' : ex.difficulty === 'Medium' ? 'Trung bình' : 'Khó'}
                                                </Tag>
                                            </div>
                                            <p style={{ margin: 0, color: '#888' }}>
                                                {ex.description?.length > 50 ? ex.description.substring(0, 50) + '...' : ex.description || 'Chưa có mô tả'}
                                            </p>
                                        </div>
                                    }
                                />
                                <div style={{ marginTop: 12, fontWeight: 'bold' }}>
                                    {ex.caloriesPerHour} kcal / giờ
                                </div>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Spin>

            <Modal
                title={currentExercise ? "Sửa bài tập" : "Thêm bài tập mới"}
                visible={isFormVisible}
                onCancel={() => setIsFormVisible(false)}
                footer={null}
            >
                <Form layout="vertical" form={form} onFinish={handleSave}>
                    <Form.Item name="name" label="Tên bài tập" rules={[{ required: true }]}>
                        <Input />
                    </Form.Item>
                    <Form.Item name="muscleGroup" label="Nhóm cơ" rules={[{ required: true }]}>
                        <Select>
                            {['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core', 'Full Body'].map(m => (
                                <Select.Option key={m} value={m}>{m}</Select.Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item name="difficulty" label="Độ khó" rules={[{ required: true }]}>
                        <Select>
                            <Select.Option value="Easy">Dễ</Select.Option>
                            <Select.Option value="Medium">Trung bình</Select.Option>
                            <Select.Option value="Hard">Khó</Select.Option>
                        </Select>
                    </Form.Item>
                    <Form.Item name="caloriesPerHour" label="Calo đốt trung bình (kcal/giờ)" rules={[{ required: true }]}>
                        <InputNumber min={0} style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item name="description" label="Mô tả / Hướng dẫn">
                        <Input.TextArea rows={4} />
                    </Form.Item>
                    <Button type="primary" htmlType="submit" style={{ width: '100%' }}>Lưu bài tập</Button>
                </Form>
            </Modal>

            <Modal
                title="Chi tiết bài tập"
                visible={isDetailVisible}
                onCancel={() => setIsDetailVisible(false)}
                footer={[
                    <Button key="close" onClick={() => setIsDetailVisible(false)}>Đóng</Button>
                ]}
            >
                {currentExercise && (
                    <div>
                        <h2>{currentExercise.name}</h2>
                        <div style={{ marginBottom: 16 }}>
                            <Tag color="blue">{currentExercise.muscleGroup}</Tag>
                            <Tag color={getDifficultyColor(currentExercise.difficulty)}>
                                {currentExercise.difficulty}
                            </Tag>
                        </div>
                        <p><strong>Calo đốt:</strong> {currentExercise.caloriesPerHour} kcal/giờ</p>
                        <div style={{ background: '#f5f5f5', padding: 16, borderRadius: 8 }}>
                            <h4>Hướng dẫn:</h4>
                            <p style={{ whiteSpace: 'pre-wrap', margin: 0 }}>
                                {currentExercise.description || 'Chưa có hướng dẫn cho bài tập này.'}
                            </p>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default ExerciseLibraryView;
