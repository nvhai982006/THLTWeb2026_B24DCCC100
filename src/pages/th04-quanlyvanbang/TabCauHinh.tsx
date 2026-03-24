import React from 'react';
import { Table, Button, Tag } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import { Config } from './shared';

interface Props {
    configs: Config[];
    openModal: (type: string) => void;
    handleDelete: (id: string, type: string) => void;
}

const TabCauHinh: React.FC<Props> = ({ configs, openModal, handleDelete }) => {
    return (
        <>
            <Button type="primary" icon={<PlusOutlined />} onClick={() => openModal('config')}>Thêm Trường Thông Tin</Button>
            <Table dataSource={configs} rowKey="id" style={{ marginTop: 10 }} columns={[
                { title: 'Tên trường (VD: Dân tộc, Nơi sinh...)', dataIndex: 'name' },
                { title: 'Kiểu dữ liệu', dataIndex: 'dataType', render: d => {
                    const colors: any = { 'String': 'green', 'Number': 'blue', 'Date': 'orange' };
                    return <Tag color={colors[d]}>{d}</Tag>
                }},
                { title: 'Xóa', render: (r) => <Button danger icon={<DeleteOutlined />} onClick={() => handleDelete(r.id, 'config')} /> }
            ]} />
        </>
    );
};

export default TabCauHinh;
