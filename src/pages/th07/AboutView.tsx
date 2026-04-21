import React from 'react';
import { Card, Typography, Row, Col, Avatar, Tag, Space } from 'antd';
import { GithubOutlined, LinkedinOutlined, TwitterOutlined } from '@ant-design/icons';

const { Title, Paragraph } = Typography;

const AboutView: React.FC = () => {
    return (
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
            <Card>
                <Row gutter={[32, 32]} align="middle">
                    <Col xs={24} md={8} style={{ textAlign: 'center' }}>
                        <Avatar size={150} src="" />
                        <Title level={3} style={{ marginTop: 16 }}>Nguyen Van Hai</Title>
                        <div style={{ color: '#888' }}>Fullstack Developer</div>
                        <Space style={{ marginTop: 16, fontSize: 24 }}>
                            <GithubOutlined style={{ cursor: 'pointer' }} />
                            <LinkedinOutlined style={{ cursor: 'pointer', color: '#0077b5' }} />
                            <TwitterOutlined style={{ cursor: 'pointer', color: '#1DA1F2' }} />
                        </Space>
                    </Col>
                    <Col xs={24} md={16}>
                        <Title level={4}>Tiểu sử</Title>
                        <Paragraph>
                            Xin chào! Tôi là một lập trình viên đam mê với công nghệ web. Đây là hệ thống Blog cá nhân của tôi được xây dựng bằng Ant Design và React.
                            Blog dùng để chia sẻ kiến thức, lưu trữ các bài viết và trải nghiệm cá nhân của tôi về công nghệ.
                        </Paragraph>

                        <Title level={4} style={{ marginTop: 32 }}>Kỹ năng</Title>
                        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                            <Tag color="cyan">React JS</Tag>
                            <Tag color="cyan">TypeScript</Tag>
                            <Tag color="green">Node.js</Tag>
                            <Tag color="blue">Ant Design</Tag>
                            <Tag color="orange">MongoDB</Tag>
                        </div>
                    </Col>
                </Row>
            </Card>
        </div>
    );
};

export default AboutView;
