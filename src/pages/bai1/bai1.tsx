import React, { useState } from 'react';
import { Table, Typography } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import dataGoc from '@/models/tienich/sanpham';

const { Title } = Typography;


interface SanPhamType {id: number;name: string;price: number;quantity: number;}

const Bai1: React.FC = () => {
const [sanPham] = useState<SanPhamType[]>(dataGoc);

const columns: ColumnsType<SanPhamType> = [
    {
    title: 'STT',
    key: 'index',
    width: 70,
    align: 'center',
    render: (_, __, index) => index + 1,
    },
    {
    title: 'Tên sản phẩm',
    dataIndex: 'name',
    key: 'name',
    },
    {
    title: 'Giá bán',
    dataIndex: 'price',
    key: 'price',
    align: 'right',
    render: (price: number) => price.toLocaleString('vi-VN') + ' ₫',
    },
    {
    title: 'Số lượng',
    dataIndex: 'quantity',
    key: 'quantity',
    align: 'center',
    },
    {
    title: 'Thành tiền',
    key: 'total',
    align: 'right',
    render: (_, record) =>
        (record.price * record.quantity).toLocaleString('vi-VN') + ' ₫',
    },
];

return (
    <div style={{ padding: '24px' }}>
    <Title level={2}>quan ly san  pham</Title>
    <button >them sap moi</button>
    <Table 
        dataSource={sanPham} 
        columns={columns} 
        rowKey="id" 
        bordered
        pagination={{ pageSize: 5 }}
    />
    </div>
);
};

export default Bai1;