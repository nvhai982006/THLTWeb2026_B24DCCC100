import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Pagination, Input, Tag, Space, Typography } from 'antd';
import { SearchOutlined, CalendarOutlined, EyeOutlined } from '@ant-design/icons';
import { Article, TagDef } from './types';
import dayjs from 'dayjs';

const { Title, Paragraph } = Typography;

export function useDebounce<T>(value: T, delay: number): T {
    const [debouncedValue, setDebouncedValue] = useState<T>(value);
    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);
        return () => clearTimeout(handler);
    }, [value, delay]);
    return debouncedValue;
}

interface HomeViewProps {
    articles: Article[];
    tags: TagDef[];
    onGoDetail: (id: string) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ articles, tags, onGoDetail }) => {
    const [searchText, setSearchText] = useState('');
    const debouncedSearch = useDebounce(searchText, 300);
    const [selectedTag, setSelectedTag] = useState<string | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 9;

    useEffect(() => {
        setCurrentPage(1);
    }, [debouncedSearch, selectedTag]);

    let filtered = articles;
    if (debouncedSearch) {
        filtered = filtered.filter(a => a.title.toLowerCase().includes(debouncedSearch.toLowerCase()));
    }
    if (selectedTag) {
        filtered = filtered.filter(a => a.tags.includes(selectedTag));
    }


    filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    const currentData = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

    return (
        <div>
            <div style={{ marginBottom: 24, display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
                <Input
                    placeholder="Tìm kiếm bài viết..."
                    prefix={<SearchOutlined />}
                    value={searchText}
                    onChange={e => setSearchText(e.target.value)}
                    style={{ width: 300 }}
                    allowClear
                />
                <div style={{ flex: 1 }}>
                    <span style={{ marginRight: 8, fontWeight: 'bold' }}>Lọc theo thẻ:</span>
                    <Tag.CheckableTag
                        checked={selectedTag === null}
                        onChange={() => setSelectedTag(null)}
                    >
                        Tất cả
                    </Tag.CheckableTag>
                    {tags.map(t => (
                        <Tag.CheckableTag
                            key={t.id}
                            checked={selectedTag === t.id}
                            onChange={(checked) => setSelectedTag(checked ? t.id : null)}
                        >
                            {t.name}
                        </Tag.CheckableTag>
                    ))}
                </div>
            </div>

            <Row gutter={[24, 24]}>
                {currentData.map(a => (
                    <Col xs={24} sm={12} md={8} key={a.id}>
                        <Card
                            hoverable
                            cover={a.coverImage ? <div style={{ height: 200, overflow: 'hidden' }}><img alt={a.title} src={a.coverImage} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div> : undefined}
                            onClick={() => onGoDetail(a.id)}
                            bodyStyle={{ padding: 16 }}
                            style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
                        >
                            <div style={{ marginBottom: 8 }}>
                                {a.tags.map(tid => {
                                    const tName = tags.find(x => x.id === tid)?.name;
                                    return tName ? <Tag color="blue" key={tid}>{tName}</Tag> : null;
                                })}
                            </div>
                            <Title level={4} style={{ marginBottom: 8 }} ellipsis={{ rows: 2 }}>{a.title}</Title>
                            <Paragraph type="secondary" ellipsis={{ rows: 3 }} style={{ flexGrow: 1, minHeight: 66 }}>
                                {a.summary}
                            </Paragraph>
                            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#888', fontSize: '12px', marginTop: 'auto' }}>
                                <Space><CalendarOutlined /> {dayjs(a.createdAt).format('DD/MM/YYYY')}</Space>
                                <Space><EyeOutlined /> {a.views} lượt xem</Space>
                            </div>
                            <div style={{ marginTop: 8, fontSize: '12px', fontWeight: 'bold' }}>Bởi {a.author}</div>
                        </Card>
                    </Col>
                ))}
            </Row>

            {filtered.length === 0 && <div style={{ textAlign: 'center', padding: 40, color: '#999' }}>Không tìm thấy bài viết nào.</div>}

            {filtered.length > 0 && (
                <div style={{ marginTop: 24, textAlign: 'center' }}>
                    <Pagination
                        current={currentPage}
                        pageSize={pageSize}
                        total={filtered.length}
                        onChange={setCurrentPage}
                    />
                </div>
            )}
        </div>
    );
};

export default HomeView;
