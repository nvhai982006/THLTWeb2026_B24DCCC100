import React from 'react';
import { Form, Input, InputNumber, Select, DatePicker, Rate, Row, Col } from 'antd';
import { Service, Staff } from './shared';

interface Props {
    modalType: string;
    services: Service[];
    staffs: Staff[];
}

const ModalContent: React.FC<Props> = ({ modalType, services, staffs }) => {
    if (modalType === 'service') return (    <>
            <Form.Item name="name" label="Tên dịch vụ" rules={[{ required: true, message: 'Nhập tên dịch vụ' }]}>
                <Input />            </Form.Item>
            <Form.Item name="price" label="Giá tiền (VNĐ)" rules={[{ required: true }]}>
                <InputNumber min={0} style={{ width: '100%' }} formatter={v => `${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')} />
            </Form.Item>
            <Form.Item name="duration" label="Thời gian thực hiện (phút)" rules={[{ required: true }]}>
                <InputNumber min={1} style={{ width: '100%' }} />
            </Form.Item>
        </>
    );

    if (modalType === 'staff') return (
        <>
            <Form.Item name="name" label="Tên nhân viên" rules={[{ required: true }]}>
                <Input />
            </Form.Item>
            <Form.Item name="schedule" label="Lịch làm việc (VD: Thứ 2-Thứ 6, 09:00-17:00)" rules={[{ required: true }]}>
                <Input placeholder="Thứ 2-Thứ 6, 09:00-17:00" />
            </Form.Item>
            <Form.Item name="maxPerDay" label="Giới hạn khách tối đa/ngày" rules={[{ required: true }]}>
                <InputNumber min={1} style={{ width: '100%' }} />
            </Form.Item>
        </>
    );

    if (modalType === 'appointment') return (
        <>
            <Form.Item name="customerName" label="Tên khách hàng" rules={[{ required: true }]}>
                <Input />
            </Form.Item>
            <Form.Item name="serviceId" label="Dịch vụ" rules={[{ required: true }]}>
                <Select options={services.map(s => ({
                    label: `${s.name} - ${s.price.toLocaleString()}đ (${s.duration} phút)`,
                    value: s.id
                }))} />
            </Form.Item>
            <Form.Item name="staffId" label="Nhân viên phục vụ" rules={[{ required: true }]}>
                <Select options={staffs.map(s => ({
                    label: `${s.name} (${s.schedule})`,
                    value: s.id
                }))} />
            </Form.Item>
            <Row gutter={12}>
                <Col span={12}>
                    <Form.Item name="date" label="Ngày hẹn" rules={[{ required: true }]}>
                        <DatePicker style={{ width: '100%' }} />
                    </Form.Item>
                </Col>
                <Col span={12}>
                    <Form.Item name="time" label="Giờ hẹn" rules={[{
                        required: true,
                        pattern: /^([01]\d|2[0-3]):[0-5]\d$/,
                        message: 'Nhập đúng định dạng HH:mm'
                    }]}>
                        <Input placeholder="09:00" />
                    </Form.Item>
                </Col>
            </Row>
        </>
    );

    if (modalType === 'review') return (
        <>
            <Form.Item name="rating" label="Đánh giá sao" rules={[{ required: true }]}>
                <Rate />
            </Form.Item>
            <Form.Item name="comment" label="Nhận xét">
                <Input.TextArea rows={3} placeholder="Chia sẻ trải nghiệm của bạn..." />
            </Form.Item>
        </>
    );

    if (modalType === 'reply') return (
        <Form.Item name="reply" label="Nội dung phản hồi" rules={[{ required: true }]}>
            <Input.TextArea rows={3} />
        </Form.Item>
    );

    return null;
};

export default ModalContent;
