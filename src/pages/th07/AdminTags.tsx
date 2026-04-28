import React, { useState } from 'react';
import { Table, Button, Space, Modal, Form, Input, message, Popconfirm, Tag as AntTag } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { Article, TagDef } from './types';

interface AdminTagsProps {
    tags: TagDef[];
    articles: Article[];
    onUpdate: (tags: TagDef[]) => void;
}

const AdminTags: React.FC<AdminTagsProps> = ({ tags, articles, onUpdate }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [form] = Form.useForm();

    const getUsageCount = (tagId: string) => {
        return articles.filter(a => a.tags.includes(tagId)).length;
    };

    const handleOpenModal = (record?: TagDef) => {
        if (record) {
            setEditingId(record.id);
            form.setFieldsValue(record);
        } else {
            setEditingId(null);
            form.resetFields();
        }
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        form.resetFields();
    };

    const handleSave = (values: any) => {
        if (editingId) {
            const newTags = tags.map(t => t.id === editingId ? { ...t, ...values } : t);
            onUpdate(newTags);
            message.success('Cập nhật Thẻ thành công!');
        } else {
            const isExist = tags.some(t => t.id === values.id);
            if (isExist) {
                message.error('ID Thẻ đã tồn tại!');
                return;
            }
            onUpdate([...tags, { ...values }]);
            message.success('Thêm Thẻ thành công!');
        }
        handleCloseModal();
    };

    const handleDelete = (id: string) => {
        const count = getUsageCount(id);
        if (count > 0) {
            message.error(`Không thể xóa thẻ đang được sử dụng ở ${count} bài viết!`);
            return;
        }
        onUpdate(tags.filter(t => t.id !== id));
        message.success('Xóa Thẻ thành công!');
    };

    const columns = [
        { title: 'ID Thẻ', dataIndex: 'id', key: 'id' },
        {
            title: 'Tên Thẻ',
            dataIndex: 'name',
            key: 'name',
            render: (name: string) => <AntTag color="blue">{name}</AntTag>
        },
        {
            title: 'Số bài viết sử dụng',
            key: 'usage',
            render: (_: any, record: TagDef) => getUsageCount(record.id)
        },
        {
            title: 'Thao tác',
            key: 'action',
            render: (_: any, record: TagDef) => (
                <Space>
                    <Button type="primary" icon={<EditOutlined />} onClick={() => handleOpenModal(record)} size="small">Sửa</Button>
                    <Popconfirm
                        title="Xóa Thẻ này?"
                        onConfirm={() => handleDelete(record.id)}
                        disabled={getUsageCount(record.id) > 0}
                    >
                        <Button danger icon={<DeleteOutlined />} size="small" disabled={getUsageCount(record.id) > 0}>Xóa</Button>
                    </Popconfirm>
                </Space>
            )
        }
    ];

    return (
        <div>
            <div style={{ marginBottom: 16 }}>
                <Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpenModal()}>
                    Thêm Thẻ Mới
                </Button>
            </div>
            <Table columns={columns} dataSource={tags} rowKey="id" pagination={{ pageSize: 10 }} bordered />

            <Modal
                title={editingId ? 'Sửa Thẻ' : 'Thêm Thẻ'}
                visible={isModalOpen}
                onCancel={handleCloseModal}
                onOk={() => form.submit()}
            >
                <Form form={form} layout="vertical" onFinish={handleSave}>
                    <Form.Item name="id" label="ID Thẻ" rules={[{ required: true, message: 'Vui lòng nhập ID' }]}>
                        <Input disabled={!!editingId} />
                    </Form.Item>
                    <Form.Item name="name" label="Tên Thẻ" rules={[{ required: true, message: 'Vui lòng nhập tên thẻ' }]}>
                        <Input />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default AdminTags;
