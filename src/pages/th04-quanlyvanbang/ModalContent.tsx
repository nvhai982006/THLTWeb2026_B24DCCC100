import React from 'react';
import { Form, Input, InputNumber, Select, DatePicker, Row, Col } from 'antd';
import { Book, Decision, Config } from './shared';

interface Props {
    modalType: string;
    books: Book[];
    decisions: Decision[];
    configs: Config[];
}

const ModalContent: React.FC<Props> = ({ modalType, books, decisions, configs }) => {
    return (
        <>
            {modalType === 'book' && (
                <Form.Item 
                    name="year" 
                    label="Năm phát hành sổ (VD: 2024)" 
                    rules={[
                        { required: true, message: 'Vui lòng nhập năm!' },
                        { type: 'number', max: new Date().getFullYear(), message: 'Năm không hợp lệ! Không được vượt quá năm hiện tại.' }
                    ]}
                >
                    <InputNumber min={1} style={{ width: '100%' }} />
                </Form.Item>
            )}

            {modalType === 'decision' && (
                <>
                    <Form.Item name="decisionNumber" label="Số Quyết định" rules={[{ required: true }]}><Input /></Form.Item>
                    <Form.Item name="date" label="Ngày ban hành" rules={[{ required: true }]}><DatePicker style={{ width: '100%' }} /></Form.Item>
                    <Form.Item name="bookId" label="Lưu vào Sổ văn bằng năm" rules={[{ required: true }]}>
                        <Select options={books.map(b => ({ label: `Sổ năm ${b.year}`, value: b.id }))} />
                    </Form.Item>
                    <Form.Item name="summary" label="Trích yếu"><Input.TextArea rows={2} /></Form.Item>
                </>
            )}

            {modalType === 'config' && (
                <>
                    <Form.Item name="name" label="Tên trường (VD: Xếp hạng, Nơi sinh...)" rules={[{ required: true }]}><Input /></Form.Item>
                    <Form.Item name="dataType" label="Kiểu dữ liệu" rules={[{ required: true }]}>
                        <Select options={[
                            { label: 'Văn bản (String)', value: 'String' },
                            { label: 'Số (Number)', value: 'Number' },
                            { label: 'Ngày tháng (Date)', value: 'Date' }
                        ]} />
                    </Form.Item>
                </>
            )}

            {modalType === 'diploma' && (
                <>
                    <Form.Item name="decisionId" label="Thuộc Quyết định tốt nghiệp" rules={[{ required: true }]}>
                        <Select options={decisions.map(d => ({ label: `QĐ số: ${d.decisionNumber} (Sổ: ${books.find(b => b.id === d.bookId)?.year})`, value: d.id }))} />
                    </Form.Item>
                    <Row gutter={16}>
                        <Col span={12}><Form.Item name="diplomaNumber" label="Số hiệu văn bằng (Nhập tay)" rules={[{ required: true }]}><Input /></Form.Item></Col>
                        <Col span={12}><Form.Item label="Số vào sổ" tooltip="Hệ thống tự động cấp phát khi lưu"><Input disabled placeholder="Tự động tăng..." /></Form.Item></Col>
                    </Row>
                    <Row gutter={16}>
                        <Col span={12}><Form.Item name="studentId" label="Mã sinh viên" rules={[{ required: true }]}><Input /></Form.Item></Col>
                        <Col span={12}><Form.Item name="fullName" label="Họ và tên" rules={[{ required: true }]}><Input /></Form.Item></Col>
                    </Row>
                    <Form.Item name="dob" label="Ngày sinh" rules={[{ required: true }]}><DatePicker style={{ width: '100%' }} /></Form.Item>

                    {configs.length > 0 && <div style={{ borderTop: '1px dashed #ccc', paddingTop: 15, marginTop: 10 }}><b>Các trường thông tin bổ sung:</b></div>}
                    {configs.map(c => (
                        <Form.Item key={c.id} name={`dynamic_${c.id}`} label={c.name}>
                            {c.dataType === 'String' && <Input />}
                            {c.dataType === 'Number' && <InputNumber min={1} style={{ width: '100%' }} />}
                            {c.dataType === 'Date' && <DatePicker style={{ width: '100%' }} />}
                        </Form.Item>
                    ))}
                </>
            )}
        </>
    );
};

export default ModalContent;
