import React, { useState, useEffect } from 'react';
import { Card, Menu } from 'antd';
import { HomeOutlined, UserOutlined, FileTextOutlined, TagsOutlined } from '@ant-design/icons';
import { Article, TagDef, loadLS, saveLS, KEYS } from './types';
import HomeView from './HomeView';
import ArticleDetailView from './ArticleDetailView';
import AboutView from './AboutView';
import AdminArticles from './AdminArticles';
import AdminTags from './AdminTags';

const initialTags: TagDef[] = [
    { id: 't1', name: 'ReactJS' },
    { id: 't2', name: 'NodeJS' },
    { id: 't3', name: 'Thủ thuật' }
];

const initialArticles: Article[] = [
    {
        id: 'a1',
        title: 'Hướng dẫn học React cơ bản',
        slug: 'huong-dan-hoc-react-co-ban',
        content: '# ReactJS Cơ Bản\n\nReact là một thư viện JavaScript dùng để xây dựng giao diện người dùng. Nó tập trung vào việc xây dựng các Component.\n\n## Component là gì?\n\nLà một thành phần độc lập, có thể tái sử dụng.',
        tags: ['t1'],
        status: 'Published',
        views: 156,
        createdAt: new Date().toISOString(),
        author: 'Admin',
        summary: 'Giới thiệu các khái niệm quan trọng nhất của React cho người mới bắt đầu.'
    },
    {
        id: 'a2',
        title: 'Xây dựng API với NodeJS và Express',
        slug: 'xay-dung-api-node-express',
        content: '# Xây dựng RESTful API\n\nExpress là framework tối thiểu và linh hoạt bậc nhất của NodeJS để làm API.',
        tags: ['t2'],
        status: 'Draft',
        views: 10,
        createdAt: new Date().toISOString(),
        author: 'Admin',
        summary: 'Bài viết này sẽ hướng dẫn tạo một server NodeJS đơn giản.'
    }
];

export type ViewState = 'HOME' | 'DETAIL' | 'ABOUT' | 'ADMIN_ARTICLES' | 'ADMIN_TAGS';

const BlogApp: React.FC = () => {
    const [articles, setArticles] = useState<Article[]>([]);
    const [tags, setTags] = useState<TagDef[]>([]);

    const [currentView, setCurrentView] = useState<ViewState>('HOME');
    const [viewingArticleId, setViewingArticleId] = useState<string | null>(null);

    useEffect(() => {
        const savedArticles = loadLS<Article[]>(KEYS.ARTICLES, []);
        if (savedArticles.length === 0) {
            setArticles(initialArticles);
            saveLS(KEYS.ARTICLES, initialArticles);
        } else {
            setArticles(savedArticles);
        }

        const savedTags = loadLS<TagDef[]>(KEYS.TAGS, []);
        if (savedTags.length === 0) {
            setTags(initialTags);
            saveLS(KEYS.TAGS, initialTags);
        } else {
            setTags(savedTags);
        }
    }, []);

    const handleUpdateArticles = (newArticles: Article[]) => {
        setArticles(newArticles);
        saveLS(KEYS.ARTICLES, newArticles);
    };

    const handleUpdateTags = (newTags: TagDef[]) => {
        setTags(newTags);
        saveLS(KEYS.TAGS, newTags);
    };

    const handleGoDetail = (id: string) => {
        setViewingArticleId(id);
        setCurrentView('DETAIL');
    };

    const handleBackHome = () => {
        setViewingArticleId(null);
        setCurrentView('HOME');
    };

    const items = [
        { label: 'Trang chủ', key: 'HOME', icon: <HomeOutlined /> },
        { label: 'Giới thiệu', key: 'ABOUT', icon: <UserOutlined /> },
        { label: 'Quản lý Bài viết', key: 'ADMIN_ARTICLES', icon: <FileTextOutlined /> },
        { label: 'Quản lý Thẻ', key: 'ADMIN_TAGS', icon: <TagsOutlined /> },
    ];

    const handleMenuClick = (e: any) => {
        setCurrentView(e.key as ViewState);
        if (e.key !== 'DETAIL') {
            setViewingArticleId(null);
        }
    };

    const renderContent = () => {
        switch (currentView) {
            case 'HOME':
                return <HomeView articles={articles.filter(a => a.status === 'Published')} tags={tags} onGoDetail={handleGoDetail} />;
            case 'DETAIL':
                return <ArticleDetailView
                    articleId={viewingArticleId}
                    articles={articles}
                    tags={tags}
                    onBack={handleBackHome}
                    onGoDetail={handleGoDetail}
                    onUpdateArticles={handleUpdateArticles}
                />;
            case 'ABOUT':
                return <AboutView />;
            case 'ADMIN_ARTICLES':
                return <AdminArticles articles={articles} tags={tags} onUpdate={handleUpdateArticles} />;
            case 'ADMIN_TAGS':
                return <AdminTags tags={tags} articles={articles} onUpdate={handleUpdateTags} />;
            default:
                return null;
        }
    };

    return (
        <Card style={{ margin: 20, minHeight: '80vh' }} bodyStyle={{ padding: 0 }}>
            <Menu
                mode="horizontal"
                selectedKeys={[currentView === 'DETAIL' ? 'HOME' : currentView]}
                items={items}
                onClick={handleMenuClick}
                style={{ marginBottom: 24, padding: '0 24px' }}
            />
            <div style={{ padding: '0 24px 24px' }}>
                {renderContent()}
            </div>
        </Card>
    );
};

export default BlogApp;
