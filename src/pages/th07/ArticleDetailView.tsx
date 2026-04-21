import React, { useEffect } from 'react';
import { Button, Typography, Tag, Space, Divider, Row, Col, Card } from 'antd';
import { ArrowLeftOutlined, CalendarOutlined, EyeOutlined } from '@ant-design/icons';
import ReactMarkdown from 'react-markdown';
import dayjs from 'dayjs';
import { Article, TagDef } from './types';

const { Title } = Typography;

interface ArticleDetailViewProps {
    articleId: string | null;
    articles: Article[];
    tags: TagDef[];
    onBack: () => void;
    onGoDetail: (id: string) => void;
    onUpdateArticles: (articles: Article[]) => void;
}

const ArticleDetailView: React.FC<ArticleDetailViewProps> = ({ articleId, articles, tags, onBack, onGoDetail, onUpdateArticles }) => {

    useEffect(() => {
        if (articleId) {
            const currentIdx = articles.findIndex(a => a.id === articleId);
            if (currentIdx !== -1) {
                const newArticles = [...articles];
                newArticles[currentIdx] = { ...newArticles[currentIdx], views: newArticles[currentIdx].views + 1 };
                onUpdateArticles(newArticles);
            }
        }

    }, [articleId]);

    const article = articles.find(a => a.id === articleId);

    if (!article) return <div>Không tìm thấy bài viết.</div>;

    const relatedArticles = articles.filter(a =>
        a.id !== article.id &&
        a.status === 'Published' &&
        a.tags.some(t => article.tags.includes(t))
    ).slice(0, 3);

    return (
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
            <Button icon={<ArrowLeftOutlined />} onClick={onBack} style={{ marginBottom: 24 }}>Quay lại</Button>

            <Title level={2}>{article.title}</Title>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap' }}>
                <Space>
                    <span style={{ fontWeight: 'bold' }}>{article.author}</span>
                    <span style={{ color: '#888' }}><CalendarOutlined /> {dayjs(article.createdAt).format('DD/MM/YYYY')}</span>
                    <span style={{ color: '#888' }}><EyeOutlined /> {article.views} lượt xem</span>
                </Space>
                <Space>
                    {article.tags.map(tid => {
                        const tName = tags.find(x => x.id === tid)?.name;
                        return tName ? <Tag color="blue" key={tid}>{tName}</Tag> : null;
                    })}
                </Space>
            </div>

            {article.coverImage && (
                <div style={{ marginBottom: 24, textAlign: 'center' }}>
                    <img src={article.coverImage} alt={article.title} style={{ maxWidth: '100%', borderRadius: 8, maxHeight: 400, objectFit: 'cover' }} />
                </div>
            )}

            <div className="markdown-body" style={{ fontSize: 16, lineHeight: 1.8 }}>
                <ReactMarkdown>{article.content}</ReactMarkdown>
            </div>

            <Divider />

            {relatedArticles.length > 0 && (
                <div>
                    <Title level={4}>Bài viết liên quan</Title>
                    <Row gutter={[16, 16]}>
                        {relatedArticles.map(ra => (
                            <Col xs={24} sm={8} key={ra.id}>
                                <Card
                                    hoverable
                                    cover={ra.coverImage ? <div style={{ height: 120, overflow: 'hidden' }}><img alt={ra.title} src={ra.coverImage} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div> : undefined}
                                    onClick={() => onGoDetail(ra.id)}
                                >
                                    <div style={{ fontWeight: 'bold', fontSize: 14 }}>{ra.title}</div>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </div>
            )}
        </div>
    );
};

export default ArticleDetailView;
