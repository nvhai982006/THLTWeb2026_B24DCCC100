import React from 'react';
import { Modal, Form, Input, Select, Row, Col } from 'antd';
import { Article, TagDef } from './types';

interface ArticleModalProps {
    open: boolean;
    editingId: string | null;
    tags: TagDef[];
    articles: Article[];
    onCancel: () => void;
    onOk: (values: any) => void;
    form: any;
}

const ArticleModal: React.FC<ArticleModalProps> = ({ open, editingId, tags, articles, onCancel, onOk, form }) => {

    const handleOk = () => {
        form.validateFields().then((values: any) => {
            if (!editingId) {
                values.id = 'A' + Date.now();
                values.views = 0;
                values.createdAt = new Date().toISOString();
                values.author = 'Admin';
            }
            onOk(values);
        });
    };

    return (
        <Modal
            title={editingId ? 'Sửa bài viết' : 'Thêm bài viết mới'}
            visible={open}
            onCancel={onCancel}
            onOk={handleOk}
            width={800}
            okText="Lưu"
            cancelText="Hủy"
        >
            <Form form={form} layout="vertical">
                <Row gutter={16}>
                    <Col span={12}>
                        <Form.Item name="title" label="Tiêu đề" rules={[{ required: true, message: 'Vui lòng nhập tiêu đề' }]}>
                            <Input />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item name="slug" label="Slug" rules={[{ required: true, message: 'Vui lòng nhập slug' }]}>
                            <Input />
                        </Form.Item>
                    </Col>
                </Row>
                <Row gutter={16}>
                    <Col span={12}>
                        <Form.Item name="coverImage" label="URL Ảnh đại diện">
                            <Input />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item name="status" label="Trạng thái" rules={[{ required: true }]}>
                            <Select>
                                <Select.Option value="Draft">Nháp (Draft)</Select.Option>
                                <Select.Option value="Published">Đã đăng (Published)</Select.Option>
                            </Select>
                        </Form.Item>
                    </Col>
                </Row>

                <Form.Item name="summary" label="Tóm tắt">
                    <Input.TextArea rows={2} />
                </Form.Item>

                <Form.Item name="tags" label="Thẻ (Tags)" rules={[{ required: true, message: 'Vui lòng chọn ít nhất 1 thẻ' }]}>
                    <Select mode="multiple" placeholder="Chọn thẻ">
                        {tags.map(t => (
                            <Select.Option key={t.id} value={t.id}>{t.name}</Select.Option>
                        ))}
                    </Select>
                </Form.Item>
                <Form.Item name="content" label="Nội dung (Markdown)" rules={[{ required: true, message: 'Vui lòng nhập nội dung' }]}>
                    <Input.TextArea rows={10} style={{ fontFamily: 'monospace' }} />
                </Form.Item>
            </Form>
        </Modal>
    );
};

export default ArticleModal;
