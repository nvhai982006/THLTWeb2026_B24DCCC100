import React from 'react';
import { Table, Button, Tag } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import { Diploma, Config, Decision } from './shared';

interface Props {
    diplomas: Diploma[];
    configs: Config[];
    decisions: Decision[];
    openModal: (type: string) => void;
    handleDelete: (id: string, type: string) => void;
}

const TabVanBang: React.FC<Props> = ({ diplomas, configs, decisions, openModal, handleDelete }) => {
    return (
        <>
            <Button type="primary" style={{ backgroundColor: '#52c41a' }} icon={<PlusOutlined />} onClick={() => openModal('diploma')}>
                Cấp Văn Bằng Mới
            </Button>
            <Table dataSource={diplomas} rowKey="id" scroll={{ x: 'max-content' }} style={{ marginTop: 10 }} columns={[
                { title: 'Số vào sổ', dataIndex: 'entryNumber', fixed: 'left', render: t => <Tag color="red">{t}</Tag> },
                { title: 'Số hiệu VB', dataIndex: 'diplomaNumber', fixed: 'left', render: t => <b>{t}</b> },
                { title: 'Mã SV', dataIndex: 'studentId' },
                { title: 'Họ và tên', dataIndex: 'fullName' },
                { title: 'Ngày sinh', dataIndex: 'dob' }, // FIXED: Added missing column
                { title: 'Quyết định', render: r => decisions.find(d => d.id === r.decisionId)?.decisionNumber },
                ...configs.map(c => ({
                    title: c.name,
                    render: (r: any) => r.dynamicData?.[c.id] || '-'
                })),
                { title: 'Xóa', fixed: 'right', render: (r) => <Button danger icon={<DeleteOutlined />} onClick={() => handleDelete(r.id, 'diploma')} /> }
            ]} />
        </>
    );
};

export default TabVanBang;
