import React from 'react';
import { Card, Table, Form, Input, InputNumber, DatePicker, Button, Tag, message } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { Diploma, Decision } from './shared';

interface Props {
    diplomas: Diploma[];
    decisions: Decision[];
    setDecisions: (decisions: Decision[]) => void;
    save: (key: string, data: any) => void;
}

const TabTraCuu: React.FC<Props> = ({ diplomas, decisions, setDecisions, save }) => {
    const [searchForm] = Form.useForm();
    const [searchResults, setSearchResults] = React.useState<Diploma[]>([]);

    const handleSearch = (values: any) => {
        // FIXED: Relaxed search requirement to at least 1 parameter
        const paramsEntered = Object.keys(values).filter(k => values[k]).length;
        if (paramsEntered < 1) {
            message.warning('Vui lòng nhập ít nhất 1 tham số để tra cứu!');
            return;
        }

        let results = diplomas.filter(dip => {
            let match = true;
            if (values.diplomaNumber && !dip.diplomaNumber.includes(values.diplomaNumber)) match = false;
            if (values.entryNumber && dip.entryNumber !== values.entryNumber) match = false;
            if (values.studentId && !dip.studentId.includes(values.studentId)) match = false;
            if (values.fullName && !dip.fullName.toLowerCase().includes(values.fullName.toLowerCase())) match = false;
            if (values.dob && dip.dob !== values.dob.format('YYYY-MM-DD')) match = false;
            return match;
        });

        setSearchResults(results);

        if (results.length > 0) {
            message.success(`Tìm thấy ${results.length} văn bằng!`);
            
            // FIXED: Immutable state update for lookupCount
            const updatedDecisions = decisions.map(d => {
                const foundInResults = results.filter(res => res.decisionId === d.id).length;
                if (foundInResults > 0) {
                    return { ...d, lookupCount: (d.lookupCount || 0) + foundInResults };
                }
                return d;
            });

            setDecisions(updatedDecisions);
            save('vb_decisions', updatedDecisions);
        } else {
            setSearchResults([]); // Ensure results are cleared if search fails
            message.error('Không tìm thấy văn bằng nào khớp với thông tin!');
        }
    };

    return (
        <>
            <Card style={{ backgroundColor: '#f0f2f5', marginBottom: 20 }}>
                <Form form={searchForm} layout="inline" onFinish={handleSearch}>
                    <Form.Item name="diplomaNumber" label="Số hiệu VB"><Input placeholder="Số hiệu..." /></Form.Item>
                    <Form.Item name="entryNumber" label="Số vào sổ"><InputNumber min={1} style={{ width: 100 }} placeholder="Số..." /></Form.Item>
                    <Form.Item name="studentId" label="Mã SV"><Input placeholder="MSV..." /></Form.Item>
                    <Form.Item name="fullName" label="Họ tên"><Input placeholder="Họ tên..." /></Form.Item>
                    <Form.Item name="dob" label="Ngày sinh"><DatePicker /></Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit" icon={<SearchOutlined />}>Tra Cứu</Button>
                    </Form.Item>
                </Form>
            </Card>

            {searchResults.length > 0 && (
                <Table dataSource={searchResults} rowKey="id" columns={[
                    { title: 'Số vào sổ', dataIndex: 'entryNumber' },
                    { title: 'Số hiệu VB', dataIndex: 'diplomaNumber' },
                    { title: 'Mã SV', dataIndex: 'studentId' },
                    { title: 'Họ và tên', dataIndex: 'fullName' },
                    { title: 'Ngày sinh', dataIndex: 'dob' },
                    { title: 'Thuộc QĐ', render: r => decisions.find(d => d.id === r.decisionId)?.decisionNumber },
                    { title: 'Trạng thái', render: () => <Tag color="green">Hợp lệ</Tag> }
                ]} />
            )}
        </>
    );
};

export default TabTraCuu;
