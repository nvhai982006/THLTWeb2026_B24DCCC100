import React, { useState } from 'react';
import { Table, Button, Space, Input, Select, Form, message, Popconfirm, Tag as AntTag } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { Article, TagDef } from './types';
import ArticleModal from './ArticleModal';

interface AdminArticlesProps {
    articles: Article[];
    tags: TagDef[];
    onUpdate: (articles: Article[]) => void;
}

const AdminArticles: React.FC<AdminArticlesProps> = ({ articles, tags, onUpdate }) => {
    const [searchText, setSearchText] = useState('');
    const [filterStatus, setFilterStatus] = useState<string | null>(null);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [form] = Form.useForm();

    const handleOpenModal = (record?: Article) => {
        if (record) {
            setEditingId(record.id);
            form.setFieldsValue(record);
        } else {
            setEditingId(null);
            form.resetFields();
            form.setFieldsValue({ status: 'Draft', coverImage: 'https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png' });
        }
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        form.resetFields();
    };

    const handleSave = (values: any) => {
        if (editingId) {
            const newArticles = articles.map(a => a.id === editingId ? { ...a, ...values } : a);
            onUpdate(newArticles);
            message.success('Cập nhật bài viết thành công!');
        } else {
            onUpdate([{ ...values }, ...articles]);
            message.success('Thêm bài viết mới thành công!');
        }
        handleCloseModal();
    };

    const handleDelete = (id: string) => {
        onUpdate(articles.filter(a => a.id !== id));
        message.success('Xóa bài viết thành công!');
    };

    const columns = [
        { title: 'Tiêu đề', dataIndex: 'title', key: 'title', width: 250 },
        {
            title: 'Trạng thái',
            dataIndex: 'status',
            key: 'status',
            render: (status: string) => <AntTag color={status === 'Published' ? 'green' : 'orange'}>{status}</AntTag>
        },
        {
            title: 'Thẻ',
            dataIndex: 'tags',
            key: 'tags',
            render: (tagIds: string[]) => (
                <Space size={[0, 4]} wrap>
                    {tagIds.map(tid => {
                        const tName = tags.find(x => x.id === tid)?.name;
                        return tName ? <AntTag color="blue" key={tid}>{tName}</AntTag> : null;
                    })}
                </Space>
            )
        },
        { title: 'Lượt xem', dataIndex: 'views', key: 'views' },
        {
            title: 'Ngày tạo',
            dataIndex: 'createdAt',
            key: 'createdAt',
            render: (val: string) => dayjs(val).format('DD/MM/YYYY HH:mm')
        },
        {
            title: 'Thao tác',
            key: 'action',
            render: (_: any, record: Article) => (
                <Space>
                    <Button type="primary" icon={<EditOutlined />} onClick={() => handleOpenModal(record)} size="small">Sửa</Button>
                    <Popconfirm
                        title="Bạn có chắc chắn muốn xóa bài viết này?"
                        onConfirm={() => handleDelete(record.id)}
                    >
                        <Button danger icon={<DeleteOutlined />} size="small">Xóa</Button>
                    </Popconfirm>
                </Space>
            )
        }
    ];

    const displayData = articles.filter(a => {
        const matchTitle = a.title.toLowerCase().includes(searchText.toLowerCase());
        const matchStatus = filterStatus ? a.status === filterStatus : true;
        return matchTitle && matchStatus;
    });

    return (
        <div>
            <div style={{ marginBottom: 16, display: 'flex', gap: 16, justifyContent: 'space-between', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', gap: 16 }}>
                    <Input
                        placeholder="Tìm kiếm tiêu đề..."
                        prefix={<SearchOutlined />}
                        value={searchText}
                        onChange={e => setSearchText(e.target.value)}
                        style={{ width: 250 }}
                        allowClear
                    />
                    <Select
                        placeholder="Lọc trạng thái"
                        style={{ width: 150 }}
                        allowClear
                        onChange={val => setFilterStatus(val)}
                    >
                        <Select.Option value="Published">Đã đăng</Select.Option>
                        <Select.Option value="Draft">Nháp</Select.Option>
                    </Select>
                </div>
                <Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpenModal()}>
                    Thêm bài viết
                </Button>
            </div>

            <Table
                columns={columns}
                dataSource={displayData}
                rowKey="id"
                pagination={{ pageSize: 10 }}
                bordered
            />

            <ArticleModal
                open={isModalOpen}
                editingId={editingId}
                tags={tags}
                articles={articles}
                onCancel={handleCloseModal}
                onOk={handleSave}
                form={form}
            />
        </div>
    );
};

export default AdminArticles;
