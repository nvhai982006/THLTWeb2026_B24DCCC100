import React from 'react';
import { Form, Input, DatePicker, Switch, Select } from 'antd';
import { Club } from './shared';

const { Option } = Select;

interface ModalFormsProps {
    modalType: 'club' | 'application';
    clubs: Club[];
}

const ModalForms: React.FC<ModalFormsProps> = ({ modalType, clubs }) => {
    if (modalType === 'club') {
        return (
            <>
                <Form.Item name="avatar" label="Ảnh đại diện (URL)" rules={[{ required: true, message: 'Vui lòng nhập URL ảnh!' }]}>
                    <Input placeholder="https://..." />
                </Form.Item>
                <Form.Item name="name" label="Tên Câu lạc bộ" rules={[{ required: true, message: 'Vui lòng nhập tên CLB!' }]}>
                    <Input />
                </Form.Item>
                <Form.Item name="establishedDate" label="Ngày thành lập" rules={[{ required: true, message: 'Vui lòng chọn ngày!' }]}>
                    <DatePicker format="DD/MM/YYYY" style={{ width: '100%' }} />
                </Form.Item>
                <Form.Item name="president" label="Chủ nhiệm CLB" rules={[{ required: true, message: 'Vui lòng nhập tên chủ nhiệm!' }]}>
                    <Input />
                </Form.Item>
                <Form.Item name="isActive" label="Đang hoạt động" valuePropName="checked" initialValue={true}>
                    <Switch />
                </Form.Item>
                <Form.Item name="description" label="Mô tả" rules={[{ required: true, message: 'Vui lòng nhập mô tả!' }]}>
                    <Input.TextArea rows={6} placeholder="Nhập mô tả tại đây..." />
                </Form.Item>
            </>
        );
    }

    if (modalType === 'application') {
        return (
            <>
                <Form.Item name="fullName" label="Họ và tên" rules={[{ required: true, message: 'Vui lòng nhập họ tên!' }]}>
                    <Input />
                </Form.Item>
                <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email', message: 'Vui lòng nhập email hợp lệ!' }]}>
                    <Input />
                </Form.Item>
                <Form.Item 
                    name="phone" 
                    label="Số điện thoại" 
                    rules={[
                        { required: true, message: 'Vui lòng nhập SĐT!' },
                        { pattern: /^0\d{9}$/, message: 'Số điện thoại phải bắt đầu bằng 0 và gồm đúng 10 chữ số!' }
                    ]}
                >
                    <Input maxLength={10} placeholder="Ví dụ: 0912345678" />
                </Form.Item>
                <Form.Item name="gender" label="Giới tính" rules={[{ required: true, message: 'Vui lòng chọn giới tính!' }]}>
                    <Select>
                        <Option value="Nam">Nam</Option>
                        <Option value="Nữ">Nữ</Option>
                        <Option value="Khác">Khác</Option>
                    </Select>
                </Form.Item>
                <Form.Item name="address" label="Địa chỉ" rules={[{ required: true, message: 'Vui lòng nhập địa chỉ!' }]}>
                    <Input />
                </Form.Item>
                <Form.Item name="skills" label="Sở trường/Năng khiếu" rules={[{ required: true, message: 'Vui lòng nhập sở trường!' }]}>
                    <Input.TextArea rows={2} />
                </Form.Item>
                <Form.Item name="clubId" label="Đăng ký vào CLB" rules={[{ required: true, message: 'Vui lòng chọn CLB!' }]}>
                    <Select showSearch optionFilterProp="children">
                        {clubs.filter(c => c.isActive).map(club => (
                            <Option key={club.id} value={club.id}>{club.name}</Option>
                        ))}
                    </Select>
                </Form.Item>
                <Form.Item name="reasonToJoin" label="Lý do tham gia" rules={[{ required: true, message: 'Vui lòng nhập lý do!' }]}>
                    <Input.TextArea rows={3} />
                </Form.Item>
            </>
        );
    }

    return null;
};

export default ModalForms;
