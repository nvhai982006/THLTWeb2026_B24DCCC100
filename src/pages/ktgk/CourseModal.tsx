import React from 'react';
import { Modal, Form, Input, Select, InputNumber } from 'antd';
import { Course, INSTRUCTORS, STATUSES } from './index';

interface CourseModalProps {
    open: boolean;
    editingId: string | null;
    courses: Course[];
    onCancel: () => void;
    onOk: (values: any) => void;
    form: any;
}

const CourseModal: React.FC<CourseModalProps> = ({ open, editingId, courses, onCancel, onOk, form }) => {
    const validateCourseName = (_: any, value: string) => {
        if (!value) {
            return Promise.resolve();
        }
        const isDuplicate = courses.some(
            (course) => course.name.trim().toLowerCase() === value.trim().toLowerCase() && course.id !== editingId
        );
        if (isDuplicate) {
            return Promise.reject(new Error('Tên khóa học đã tồn tại! Vui lòng chọn tên khác.'));
        }
        return Promise.resolve();
    };

    return (
        <Modal
            title={editingId ? 'Cập nhật Khóa học' : 'Thêm mới Khóa học'}
            visible={open}
            onCancel={onCancel}
            onOk={() => form.submit()}
            destroyOnClose
            width={700}
            okText={editingId ? 'Cập nhật' : 'Thêm mới'}
            cancelText="Hủy"
        >
            <Form form={form} layout="vertical" onFinish={onOk}>
                {!editingId && (
                    <Form.Item
                        name="id"
                        label="ID Khóa học"
                        rules={[{ required: true, message: 'Vui lòng nhập ID khóa học!' }]}
                    >
                        <Input placeholder="Nhập ID khóa học (Ví dụ: KH003)" />
                    </Form.Item>
                )}

                <Form.Item
                    name="name"
                    label="Tên khóa học"
                    rules={[
                        { required: true, message: 'Vui lòng nhập tên khóa học!' },
                        { max: 100, message: 'Tên khóa học không vượt quá 100 ký tự!' },
                        { validator: validateCourseName }
                    ]}
                >
                    <Input placeholder="Nhập tên khóa học" maxLength={100} showCount />
                </Form.Item>

                <Form.Item
                    name="instructor"
                    label="Giảng viên"
                    rules={[{ required: true, message: 'Vui lòng chọn giảng viên!' }]}
                >
                    <Select placeholder="Chọn giảng viên">
                        {INSTRUCTORS.map(instructor => (
                            <Select.Option key={instructor} value={instructor}>
                                {instructor}
                            </Select.Option>
                        ))}
                    </Select>
                </Form.Item>

                <Form.Item
                    name="studentCount"
                    label="Số lượng học viên"
                    rules={[{ required: true, message: 'Vui lòng nhập số lượng học viên!' }]}
                >
                    <InputNumber min={0} style={{ width: '100%' }} placeholder="Nhập số lượng" />
                </Form.Item>

                <Form.Item
                    name="status"
                    label="Trạng thái"
                    rules={[{ required: true, message: 'Vui lòng chọn trạng thái!' }]}
                >
                    <Select placeholder="Chọn trạng thái">
                        {STATUSES.map(status => (
                            <Select.Option key={status} value={status}>
                                {status}
                            </Select.Option>
                        ))}
                    </Select>
                </Form.Item>

                <Form.Item
                    name="description"
                    label="Mô tả khóa học (HTML)"
                    rules={[{ required: true, message: 'Vui lòng nhập mô tả khóa học!' }]}
                >
                    <Input.TextArea rows={4} placeholder="<h1>Tiêu đề</h1><p>Nội dung khóa học...</p>" />
                </Form.Item>
            </Form>
        </Modal>
    );
};

export default CourseModal;
