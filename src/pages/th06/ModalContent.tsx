import React from 'react';
import { Form, Input, InputNumber, Select, Row, Col } from 'antd';

const { Option } = Select;

interface ModalContentProps {
    modalType: string;
}

const ModalContent: React.FC<ModalContentProps> = ({ modalType }) => {
    
    if (modalType === 'destination') {
        return (
            <Row gutter={16}>
                <Col span={12}>
                    <Form.Item name="name" label="Tên địa điểm" rules={[{ required: true, message: 'Vui lòng nhập tên!' }]}>
                        <Input />
                    </Form.Item>
                </Col>
                <Col span={12}>
                    <Form.Item name="location" label="Vị trí / Tỉnh thành" rules={[{ required: true, message: 'Vui lòng nhập vị trí!' }]}>
                        <Input />
                    </Form.Item>
                </Col>
                <Col span={12}>
                    <Form.Item name="type" label="Loại hình" rules={[{ required: true }]}>
                        <Select>
                            <Option value="biển">Biển</Option>
                            <Option value="núi">Núi</Option>
                            <Option value="thành phố">Thành phố</Option>
                        </Select>
                    </Form.Item>
                </Col>
                <Col span={12}>
                    <Form.Item name="price" label="Mức chi phí gốc (VND)" rules={[{ required: true }]}>
                        <InputNumber style={{ width: '100%' }} />
                    </Form.Item>
                </Col>
                <Col span={12}>
                    <Form.Item name="rating" label="Rating (1-5)" rules={[{ required: true }]}>
                        <InputNumber style={{ width: '100%' }} min={1} max={5} step={0.1} />
                    </Form.Item>
                </Col>
                <Col span={8}>
                    <Form.Item name="costFood" label="Giá ăn uống mặc định (VND)">
                        <InputNumber style={{ width: '100%' }} />
                    </Form.Item>
                </Col>
                <Col span={8}>
                    <Form.Item name="costStay" label="Giá lưu trú dự kiến (VND)">
                        <InputNumber style={{ width: '100%' }} />
                    </Form.Item>
                </Col>
                <Col span={8}>
                    <Form.Item name="costTravel" label="Giá vé / Phương tiện (VND)">
                        <InputNumber style={{ width: '100%' }} />
                    </Form.Item>
                </Col>
                <Col span={24}>
                    <Form.Item name="timeToVisit" label="Thời gian khuyên dùng (Giờ)" rules={[{ required: true }]}>
                        <InputNumber style={{ width: '100%' }} />
                    </Form.Item>
                </Col>
                <Col span={24}>
                    <Form.Item name="description" label="Mô tả ngắn">
                        <Input.TextArea rows={3} />
                    </Form.Item>
                </Col>
            </Row>
        );
    }

    // Return empty or budget format if there's other modal types
    return <div>Chưa cấu hình cho loại này!</div>;
};

export default ModalContent;
