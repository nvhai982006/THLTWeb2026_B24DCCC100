import React from 'react';
import { Card, Table, Button, Tag, Row, Col } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';
import { Book, Decision } from './shared';

interface Props {
    books: Book[];
    decisions: Decision[];
    openModal: (type: string) => void;
    handleDelete: (id: string, type: string) => void;
}

const TabSoQuyetDinh: React.FC<Props> = ({ books, decisions, openModal, handleDelete }) => {
    return (
        <Row gutter={16}>
            <Col span={10}>
                <Card title="Sổ Văn Bằng" size="small" extra={<Button type="primary" size="small" onClick={() => openModal('book')}>Mở Sổ Mới</Button>}>
                    <Table dataSource={books} rowKey="id" size="small" columns={[
                        { title: 'Năm', dataIndex: 'year', render: y => <b>{y}</b> },
                        { title: 'Số vào sổ hiện tại', dataIndex: 'currentEntry' },
                        { title: '', render: (r) => <Button danger icon={<DeleteOutlined />} onClick={() => handleDelete(r.id, 'book')} /> }
                    ]} />
                </Card>
            </Col>
            <Col span={14}>
                <Card title="Quyết Định Tốt Nghiệp" size="small" extra={<Button type="primary" size="small" onClick={() => openModal('decision')}>Thêm QĐ</Button>}>
                    <Table dataSource={decisions} rowKey="id" size="small" columns={[
                        { title: 'Số QĐ', dataIndex: 'decisionNumber', render: t => <b>{t}</b> },
                        { title: 'Ngày ban hành', dataIndex: 'date' },
                        { title: 'Thuộc Sổ', render: r => books.find(b => b.id === r.bookId)?.year },
                        { title: 'Lượt tra cứu', dataIndex: 'lookupCount', render: c => <Tag color="blue">{c || 0}</Tag> },
                        { title: '', render: (r) => <Button danger icon={<DeleteOutlined />} onClick={() => handleDelete(r.id, 'decision')} /> }
                    ]} />
                </Card>
            </Col>
        </Row>
    );
};

export default TabSoQuyetDinh;
