import React, { useEffect } from 'react';
import { Form, Input, InputNumber, Select, DatePicker, Row, Col, Tag, Button } from 'antd';
import { useModel } from 'umi';
import TableBase from '@/components/Table';
import type { IColumn } from '@/components/Table/typing';
import moment from 'moment';

const FormWorkout: React.FC = () => {
    const { record, visibleForm, putModel, postModel, formSubmiting } = useModel('th08.workout' as any);
    const [form] = Form.useForm();

    useEffect(() => {
        if (!visibleForm) form.resetFields();
        else {
            if (record?._id) {
                form.setFieldsValue({
                    ...record,
                    date: record.date ? moment(record.date) : null
                });
            } else {
                form.setFieldsValue({ status: 'Completed', date: moment() });
            }
        }
    }, [record, visibleForm]);

    const onFinish = async (values: any) => {
        const payload = {
            ...values,
            date: values.date ? values.date.format('YYYY-MM-DD') : null
        };
        if (record?._id) {
            await putModel(record._id, payload);
        } else {
            await postModel(payload);
        }
    };

    return (
        <Form form={form} layout="vertical" onFinish={onFinish} style={{ padding: 24 }}>
            <Row gutter={16}>
                <Col span={12}>
                    <Form.Item name="date" label="Ngày tập" rules={[{ required: true }]}>
                        <DatePicker format="DD/MM/YYYY" style={{ width: '100%' }} />
                    </Form.Item>
                </Col>
                <Col span={12}>
                    <Form.Item name="type" label="Loại bài tập" rules={[{ required: true }]}>
                        <Select>
                            <Select.Option value="Cardio">Cardio</Select.Option>
                            <Select.Option value="Strength">Strength</Select.Option>
                            <Select.Option value="Yoga">Yoga</Select.Option>
                            <Select.Option value="HIIT">HIIT</Select.Option>
                            <Select.Option value="Other">Khác</Select.Option>
                        </Select>
                    </Form.Item>
                </Col>
                <Col span={12}>
                    <Form.Item name="duration" label="Thời lượng (phút)" rules={[{ required: true }]}>
                        <InputNumber min={1} style={{ width: '100%' }} />
                    </Form.Item>
                </Col>
                <Col span={12}>
                    <Form.Item name="calories" label="Calo đốt" rules={[{ required: true }]}>
                        <InputNumber min={0} style={{ width: '100%' }} />
                    </Form.Item>
                </Col>
                <Col span={24}>
                    <Form.Item name="status" label="Trạng thái">
                        <Select>
                            <Select.Option value="Completed">Hoàn thành</Select.Option>
                            <Select.Option value="Missed">Bỏ lỡ</Select.Option>
                        </Select>
                    </Form.Item>
                </Col>
                <Col span={24}>
                    <Form.Item name="notes" label="Ghi chú">
                        <Input.TextArea rows={3} />
                    </Form.Item>
                </Col>
            </Row>
            <div style={{ textAlign: 'right' }}>
                <Button type="primary" htmlType="submit" loading={formSubmiting}>Lưu</Button>
            </div>
        </Form>
    );
};

const WorkoutLogView: React.FC = () => {
    const columns: IColumn<any>[] = [
        {
            title: 'Ngày',
            dataIndex: 'date',
            width: 120,
            render: (val: string) => val ? moment(val).format('DD/MM/YYYY') : ''
        },
        {
            title: 'Loại bài tập',
            dataIndex: 'type',
            width: 150,
            filterType: 'select',
            filterData: [
                { label: 'Cardio', value: 'Cardio' },
                { label: 'Strength', value: 'Strength' },
                { label: 'Yoga', value: 'Yoga' },
                { label: 'HIIT', value: 'HIIT' },
                { label: 'Other', value: 'Other' },
            ]
        },
        {
            title: 'Thời lượng (p)',
            dataIndex: 'duration',
            width: 120,
            align: 'right'
        },
        {
            title: 'Calo đốt',
            dataIndex: 'calories',
            width: 100,
            align: 'right'
        },
        {
            title: 'Ghi chú',
            dataIndex: 'notes',
            width: 250,
            filterType: 'string'
        },
        {
            title: 'Trạng thái',
            dataIndex: 'status',
            width: 120,
            render: (val: string) => <Tag color={val === 'Completed' ? 'green' : 'red'}>{val}</Tag>
        }
    ];

    return (
        <TableBase
            modelName="th08.workout"
            title="Nhật ký tập luyện"
            columns={columns}
            Form={FormWorkout}
            widthDrawer={500}
            rowSelection
            deleteMany
        />
    );
};

export default WorkoutLogView;
