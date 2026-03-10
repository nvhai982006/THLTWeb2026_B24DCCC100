import React, { useState, useEffect } from 'react';
import { Card, Tabs, Table, Button, Space, Tag, message } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';

const Baitap1: React.FC = () => {
    const [history, setHistory] = useState<any[]>([]);
    const [activeTab, setActiveTab] = useState('1');

    useEffect(() => {
        const h = JSON.parse(localStorage.getItem('rps_history') || '[]');
        setHistory(h);
    }, []);

    const save = (key: string, data: any) => localStorage.setItem(key, JSON.stringify(data));

    const playTurn = (userChoiceStr: string) => {
        const choices = ['Kéo', 'Búa', 'Bao'];
        const compIndex = Math.floor(Math.random() * 3);
        const computerChoiceStr = choices[compIndex];
        
        let result = '';
        if (userChoiceStr === computerChoiceStr) {
            result = 'Hòa';
        } else if (
            (userChoiceStr === 'Kéo' && computerChoiceStr === 'Bao') ||
            (userChoiceStr === 'Búa' && computerChoiceStr === 'Kéo') ||
            (userChoiceStr === 'Bao' && computerChoiceStr === 'Búa')
        ) {
            result = 'Thắng';
        } else {
            result = 'Thua';
        }

        const newRecord = {
            id: Date.now().toString(),
            user: userChoiceStr,
            computer: computerChoiceStr,
            result: result,
            time: new Date().toLocaleTimeString('vi-VN') + ' ' + new Date().toLocaleDateString('vi-VN')
        };

        const newData = [newRecord, ...history];
        setHistory(newData);
        save('rps_history', newData);
        
        if (result === 'Thắng') message.success(`Bạn chọn ${userChoiceStr}, Máy chọn ${computerChoiceStr}. Bạn Thắng!`);
        else if (result === 'Thua') message.error(`Bạn chọn ${userChoiceStr}, Máy chọn ${computerChoiceStr}. Bạn Thua!`);
        else message.warning(`Bạn chọn ${userChoiceStr}, Máy chọn ${computerChoiceStr}. Hòa!`);
    };

    
    const handleDelete = (id: string) => {
        const d = history.filter(item => item.id !== id);
        setHistory(d);
        save('rps_history', d);
        message.info('Đã xóa ván đấu khỏi lịch sử!');
    };

    const handleDeleteAll = () => {
        const xacNhan = window.confirm("Bạn có chắc chắn muốn xóa tất cả lịch sử đấu không?");
        
        if (xacNhan) {
            setHistory([]);
            save('rps_history', []);
            message.success('Đã xóa toàn bộ lịch sử đấu!');
        }
    };
    const columns = [
        { title: 'Thời gian', dataIndex: 'time' },
        { title: 'Bạn chọn', dataIndex: 'user', render: (t: string) => <b>{t}</b> },
        { title: 'Máy chọn', dataIndex: 'computer' },
        { 
            title: 'Kết quả', 
            dataIndex: 'result',
            render: (res: string) => {
                if (res === 'Thắng') return <Tag color="green">Thắng</Tag>;
                if (res === 'Thua') return <Tag color="red">Thua</Tag>;
                return <Tag color="orange">Hòa</Tag>;
            }
        },
        { title: 'Xóa', render: (r: any) => <Button danger icon={<DeleteOutlined />} onClick={() => handleDelete(r.id)} /> }
    ];

    return (
        <Card title="Bài 1: Trò Chơi Oẳn Tù Tì" style={{ margin: 20 }}>
            <Tabs defaultActiveKey="1" activeKey={activeTab} onChange={setActiveTab}>
                
                <Tabs.TabPane tab="Game" key="1">
                    <div style={{ textAlign: 'center', padding: '40px 0' }}>
                        <h2 style={{ marginBottom: 30 }}>chon 1 trong 3</h2>
                        <Space size="large">
                            <Button size="large" type="primary" onClick={() => playTurn('Kéo')}>Kéo</Button>
                            <Button size="large" type="primary" danger onClick={() => playTurn('Búa')}>Búa</Button>
                            <Button size="large" style={{ backgroundColor: '#52c41a', color: 'white' }} onClick={() => playTurn('Bao')}>Bao</Button>
                        </Space>
                    </div>
                </Tabs.TabPane>
                
                <Tabs.TabPane tab="Lịch Sử" key="2">
                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 10 }}>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 10 }}>
                        {history.length > 0 && (
                            <Button danger onClick={handleDeleteAll}>
                                Xóa tất cả
                            </Button>
                        )}
                    </div>
                    </div>
                    <Table 
                        dataSource={history} 
                        rowKey="id" 
                        columns={columns} 
                        pagination={{ pageSize: 5 }} 
                        style={{ marginTop: 10 }}
                    />
                </Tabs.TabPane>

            </Tabs>
        </Card>
    );
};

export default Baitap1;