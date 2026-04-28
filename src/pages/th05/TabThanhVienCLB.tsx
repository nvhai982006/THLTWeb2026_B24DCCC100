import React, { useState } from 'react';
import { Table, Button, Space, Card, Modal, Select, message } from 'antd';
import { Application, Club } from './shared';

const { Option } = Select;

interface Props {
    members: Application[];
    clubs: Club[];
    handleMoveMembers: (ids: string[], newClubId: string) => void;
}

const TabThanhVienCLB: React.FC<Props> = ({ members, clubs, handleMoveMembers }) => {
    const [selectedClub, setSelectedClub] = useState<string | null>(null);
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [isMoveModalVisible, setIsMoveModalVisible] = useState(false);
    const [targetClubId, setTargetClubId] = useState<string | null>(null);

    const filteredMembers = selectedClub ? members.filter(m => m.clubId === selectedClub) : members;

    const columns: any = [
        { title: 'Họ tên', dataIndex: 'fullName', key: 'fullName' },
        { title: 'SĐT', dataIndex: 'phone', key: 'phone' },
        { title: 'Email', dataIndex: 'email', key: 'email' },
        { title: 'Giới tính', dataIndex: 'gender', key: 'gender' },
        { 
            title: 'CLB hiện tại', 
            dataIndex: 'clubId', 
            key: 'clubId',
            render: (val: string) => clubs.find(c => c.id === val)?.name || 'N/A'
        }
    ];

    const handleConfirmMove = () => {
        if (!targetClubId) {
            message.error('Vui lòng chọn CLB chuyển đến!');
            return;
        }
        handleMoveMembers(selectedRowKeys as string[], targetClubId);
        setIsMoveModalVisible(false);
        setSelectedRowKeys([]);
        setTargetClubId(null);
    };

    return (
        <Card title="Quản lý Thành viên Câu lạc bộ">
            <div style={{ marginBottom: 16 }}>
                <Space>
                    <span>Lọc theo CLB:</span>
                    <Select 
                        style={{ width: 250 }} 
                        placeholder="Chọn Câu lạc bộ" 
                        allowClear 
                        onChange={val => setSelectedClub(val)}
                    >
                        {clubs.map(c => <Option key={c.id} value={c.id}>{c.name}</Option>)}
                    </Select>
                    
                    <Button 
                        type="primary" 
                        disabled={selectedRowKeys.length === 0}
                        onClick={() => setIsMoveModalVisible(true)}
                    >
                        Chuyển CLB cho {selectedRowKeys.length} thành viên
                    </Button>
                </Space>
            </div>

            <Table 
                rowSelection={{
                    selectedRowKeys,
                    onChange: keys => setSelectedRowKeys(keys)
                }}
                columns={columns} 
                dataSource={filteredMembers} 
                rowKey="id" 
                pagination={{ pageSize: 5 }} 
            />

            <Modal
                title="Chuyển Câu lạc bộ"
                visible={isMoveModalVisible}
                onOk={handleConfirmMove}
                onCancel={() => setIsMoveModalVisible(false)}
            >
                <p>Bạn đang chọn chuyển <b>{selectedRowKeys.length}</b> thành viên sang CLB mới.</p>
                <p>Chọn Câu lạc bộ chuyển đến:</p>
                <Select style={{ width: '100%' }} onChange={val => setTargetClubId(val)} value={targetClubId} placeholder="Chọn CLB...">
                    {clubs.filter(c => c.isActive).map(c => <Option key={c.id} value={c.id}>{c.name}</Option>)}
                </Select>
            </Modal>
        </Card>
    );
};

export default TabThanhVienCLB;
