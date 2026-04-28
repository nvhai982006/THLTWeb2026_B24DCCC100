import React, { useEffect, useState } from 'react';
import { Card, Row, Col, Progress, Segmented, Button, Drawer, Form, Input, InputNumber, Select, DatePicker, Popconfirm, Spin } from 'antd';
import { useModel } from 'umi';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import moment from 'moment';

const GoalManagementView: React.FC = () => {
    const { danhSach, getModel, loading, deleteModel, postModel, putModel } = useModel('th08.goal' as any);
    
    const [filterStatus, setFilterStatus] = useState<string>('All');
    const [drawerVisible, setDrawerVisible] = useState(false);
    const [form] = Form.useForm();

    useEffect(() => {
        getModel();
    }, []);

    const handleUpdateCurrentValue = async (id: string, currentVal: number, targetVal: number) => {
        let newStatus = 'In Progress';
        if (currentVal >= targetVal) newStatus = 'Achieved';
        
        await putModel(id, { currentValue: currentVal, status: newStatus });
    };

    const handleSave = async (values: any) => {
        const payload = {
            ...values,
            deadline: values.deadline ? values.deadline.format('YYYY-MM-DD') : null
        };
        await postModel(payload);
        setDrawerVisible(false);
        form.resetFields();
    };

    const filteredData = filterStatus === 'All' 
        ? danhSach 
        : danhSach.filter((g: any) => g.status === filterStatus);

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                <Segmented 
                    options={['All', 'In Progress', 'Achieved', 'Cancelled']} 
                    value={filterStatus}
                    onChange={(val) => setFilterStatus(val as string)}
                />
                <Button type="primary" icon={<PlusOutlined />} onClick={() => {
                    form.resetFields();
                    form.setFieldsValue({ status: 'In Progress', currentValue: 0 });
                    setDrawerVisible(true);
                }}>
                    Thêm mục tiêu
                </Button>
            </div>

            <Spin spinning={loading}>
                <Row gutter={[16, 16]}>
                    {filteredData.map((goal: any) => {
                        const percent = Math.min(100, Math.round((goal.currentValue / goal.targetValue) * 100)) || 0;
                        let statusColor = 'normal';
                        if (goal.status === 'Achieved') statusColor = 'success';
                        if (goal.status === 'Cancelled') statusColor = 'exception';

                        return (
                            <Col span={8} key={goal._id}>
                                <Card 
                                    title={goal.name}
                                    extra={
                                        <Popconfirm title="Xóa mục tiêu này?" onConfirm={() => deleteModel(goal._id)}>
                                            <Button type="text" danger icon={<DeleteOutlined />} />
                                        </Popconfirm>
                                    }
                                >
                                    <p><b>Loại:</b> {goal.type}</p>
                                    <p><b>Hạn chót:</b> {goal.deadline ? moment(goal.deadline).format('DD/MM/YYYY') : 'Không có'}</p>
                                    <p><b>Trạng thái:</b> {goal.status}</p>
                                    
                                    <div style={{ marginTop: 16 }}>
                                        <Progress percent={percent} status={statusColor as any} />
                                    </div>
                                    <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                                        <span>Hiện tại:</span>
                                        <InputNumber 
                                            value={goal.currentValue}
                                            onChange={(val) => handleUpdateCurrentValue(goal._id, Number(val), goal.targetValue)}
                                            style={{ width: 100 }}
                                        />
                                        <span> / {goal.targetValue}</span>
                                    </div>
                                </Card>
                            </Col>
                        );
                    })}
                </Row>
            </Spin>

            <Drawer
                title="Thêm mục tiêu mới"
                width={400}
                onClose={() => setDrawerVisible(false)}
                visible={drawerVisible}
                bodyStyle={{ paddingBottom: 80 }}
            >
                <Form layout="vertical" form={form} onFinish={handleSave}>
                    <Form.Item name="name" label="Tên mục tiêu" rules={[{ required: true }]}>
                        <Input placeholder="VD: Chạy bộ 5km" />
                    </Form.Item>
                    <Form.Item name="type" label="Loại" rules={[{ required: true }]}>
                        <Select>
                            <Select.Option value="Weight Loss">Giảm cân</Select.Option>
                            <Select.Option value="Muscle Gain">Tăng cơ</Select.Option>
                            <Select.Option value="Endurance">Cải thiện sức bền</Select.Option>
                            <Select.Option value="Other">Khác</Select.Option>
                        </Select>
                    </Form.Item>
                    <Form.Item name="targetValue" label="Mục tiêu (Số)" rules={[{ required: true }]}>
                        <InputNumber style={{ width: '100%' }} min={1} />
                    </Form.Item>
                    <Form.Item name="currentValue" label="Hiện tại">
                        <InputNumber style={{ width: '100%' }} min={0} />
                    </Form.Item>
                    <Form.Item name="deadline" label="Hạn chót">
                        <DatePicker format="DD/MM/YYYY" style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item name="status" label="Trạng thái" hidden>
                        <Input />
                    </Form.Item>
                    <Button type="primary" htmlType="submit" style={{ width: '100%' }}>Lưu mục tiêu</Button>
                </Form>
            </Drawer>
        </div>
    );
};

export default GoalManagementView;
