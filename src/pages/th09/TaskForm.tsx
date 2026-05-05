import React, { useEffect } from 'react';
import { Modal, Form, Input, DatePicker, Select } from 'antd';
import moment from 'moment';
import { Task } from './types';

const { Option } = Select;

interface TaskFormProps {
    visible: boolean;
    onCancel: () => void;
    onSubmit: (values: any) => void;
    initialValues?: Task | null;
}

const TaskForm: React.FC<TaskFormProps> = ({ visible, onCancel, onSubmit, initialValues }) => {
    const [form] = Form.useForm();

    useEffect(() => {
        if (visible) {
            if (initialValues) {
                form.setFieldsValue({
                    ...initialValues,
                    deadline: moment(initialValues.deadline)
                });
            } else {
                form.resetFields();
            }
        }
    }, [visible, initialValues, form]);

    const handleOk = () => {
        form.validateFields()
            .then(values => {
                const formattedValues = {
                    ...values,
                    deadline: values.deadline.toISOString(),
                };
                onSubmit(formattedValues);
            })
            .catch(info => {
                console.log('Validate Failed:', info);
            });
    };

    return (
        <Modal
            visible={visible}
            title={initialValues ? 'Chỉnh sửa công việc' : 'Thêm công việc mới'}
            okText="Lưu"
            cancelText="Hủy"
            onCancel={onCancel}
            onOk={handleOk}
        >
            <Form
                form={form}
                layout="vertical"
                initialValues={{ status: 'To Do', priority: 'Medium' }}
            >
                <Form.Item
                    name="title"
                    label="Tên công việc"
                    rules={[{ required: true, message: 'Vui lòng nhập tên công việc!' }]}
                >
                    <Input placeholder="Nhập tên công việc" />
                </Form.Item>

                <Form.Item
                    name="description"
                    label="Mô tả"
                >
                    <Input.TextArea rows={3} placeholder="Mô tả chi tiết" />
                </Form.Item>

                <Form.Item
                    name="deadline"
                    label="Hạn chót"
                    rules={[{ required: true, message: 'Vui lòng chọn hạn chót!' }]}
                >
                    <DatePicker style={{ width: '100%' }} showTime format="YYYY-MM-DD HH:mm:ss" />
                </Form.Item>

                <Form.Item
                    name="priority"
                    label="Mức độ ưu tiên"
                    rules={[{ required: true, message: 'Vui lòng chọn mức độ ưu tiên!' }]}
                >
                    <Select>
                        <Option value="High">Cao</Option>
                        <Option value="Medium">Trung bình</Option>
                        <Option value="Low">Thấp</Option>
                    </Select>
                </Form.Item>

                <Form.Item
                    name="status"
                    label="Trạng thái"
                >
                    <Select>
                        <Option value="To Do">Cần làm</Option>
                        <Option value="In Progress">Đang làm</Option>
                        <Option value="Done">Hoàn thành</Option>
                    </Select>
                </Form.Item>

                <Form.Item
                    name="tags"
                    label="Tags"
                >
                    <Select mode="tags" style={{ width: '100%' }} placeholder="Thêm tags">
                    </Select>
                </Form.Item>
            </Form>
        </Modal>
    );
};

export default TaskForm;
