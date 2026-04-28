import React, { useEffect } from 'react';
import { Form, InputNumber, DatePicker, Row, Col, Tag, Button } from 'antd';
import { useModel } from 'umi';
import TableBase from '@/components/Table';
import type { IColumn } from '@/components/Table/typing';
import moment from 'moment';

const getBmiConfig = (bmi: number) => {
    if (bmi < 18.5) return { color: 'blue', label: 'Thiếu cân' };
    if (bmi < 25) return { color: 'green', label: 'Bình thường' };
    if (bmi < 30) return { color: 'gold', label: 'Thừa cân' };
    return { color: 'red', label: 'Béo phì' };
};

const FormHealth: React.FC = () => {
    const { record, visibleForm, putModel, postModel, formSubmiting } = useModel('th08.health' as any);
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
                form.setFieldsValue({ date: moment() });
            }
        }
    }, [record, visibleForm]);

    const onValuesChange = (changedValues: any, allValues: any) => {
        if (changedValues.weight || changedValues.height) {
            const w = allValues.weight;
            const h = allValues.height;
            if (w && h) {
                const bmi = w / Math.pow(h / 100, 2);
                form.setFieldsValue({ bmi: parseFloat(bmi.toFixed(2)) });
            }
        }
    };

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
        <Form form={form} layout="vertical" onValuesChange={onValuesChange} onFinish={onFinish} style={{ padding: 24 }}>
            <Row gutter={16}>
                <Col span={12}>
                    <Form.Item name="date" label="Ngày" rules={[{ required: true }]}>
                        <DatePicker format="DD/MM/YYYY" style={{ width: '100%' }} />
                    </Form.Item>
                </Col>
                <Col span={12}></Col>
                <Col span={12}>
                    <Form.Item name="weight" label="Cân nặng (kg)" rules={[{ required: true }]}>
                        <InputNumber min={1} style={{ width: '100%' }} />
                    </Form.Item>
                </Col>
                <Col span={12}>
                    <Form.Item name="height" label="Chiều cao (cm)" rules={[{ required: true }]}>
                        <InputNumber min={1} style={{ width: '100%' }} />
                    </Form.Item>
                </Col>
                <Col span={12}>
                    <Form.Item name="restingHeartRate" label="Nhịp tim lúc nghỉ (bpm)" rules={[{ required: true }]}>
                        <InputNumber min={0} style={{ width: '100%' }} />
                    </Form.Item>
                </Col>
                <Col span={12}>
                    <Form.Item name="sleepHours" label="Giờ ngủ (tiếng)" rules={[{ required: true }]}>
                        <InputNumber min={0} max={24} style={{ width: '100%' }} />
                    </Form.Item>
                </Col>
                <Col span={12}>
                    <Form.Item name="bmi" label="Chỉ số BMI (Tự động)">
                        <InputNumber disabled style={{ width: '100%' }} />
                    </Form.Item>
                </Col>
            </Row>
            <div style={{ textAlign: 'right' }}>
                <Button type="primary" htmlType="submit" loading={formSubmiting}>Lưu</Button>
            </div>
        </Form>
    );
};

const HealthLogView: React.FC = () => {
    const columns: IColumn<any>[] = [
        {
            title: 'Ngày',
            dataIndex: 'date',
            width: 120,
            render: (val: string) => val ? moment(val).format('DD/MM/YYYY') : ''
        },
        {
            title: 'Cân nặng (kg)',
            dataIndex: 'weight',
            width: 120,
            align: 'right'
        },
        {
            title: 'Chiều cao (cm)',
            dataIndex: 'height',
            width: 120,
            align: 'right'
        },
        {
            title: 'BMI',
            dataIndex: 'bmi',
            width: 120,
            align: 'center',
            render: (val: number) => {
                if (!val) return '-';
                const config = getBmiConfig(val);
                return <Tag color={config.color}>{val} - {config.label}</Tag>;
            }
        },
        {
            title: 'Nhịp tim (bpm)',
            dataIndex: 'restingHeartRate',
            width: 150,
            align: 'right'
        },
        {
            title: 'Giờ ngủ',
            dataIndex: 'sleepHours',
            width: 100,
            align: 'right'
        }
    ];

    return (
        <TableBase
            modelName="th08.health"
            title="Nhật ký sức khỏe"
            columns={columns}
            Form={FormHealth}
            widthDrawer={500}
            rowSelection
            deleteMany
        />
    );
};

export default HealthLogView;
