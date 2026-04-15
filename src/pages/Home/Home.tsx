import React, { useEffect, useState } from 'react';
import { Layout, Row, Col, Card, Tabs, Typography, Spin, Empty } from 'antd';
import { FireOutlined, ThunderboltOutlined, TrophyOutlined } from '@ant-design/icons';
import { DealCard } from '../../components/flight/DealCard';
import { DealInfo } from '../../types/flight';
import { getHotDeals, getTodayDeals } from '../../data/mockDeals';
import { useNavigate } from 'react-router-dom';

const { Title, Text } = Typography;
const { Content } = Layout;

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const [hotDeals, setHotDeals] = useState<DealInfo[]>([]);
  const [todayDeals, setTodayDeals] = useState<DealInfo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 模拟数据加载
    setTimeout(() => {
      setHotDeals(getHotDeals(10));
      setTodayDeals(getTodayDeals(10));
      setLoading(false);
    }, 500);
  }, []);

  const handleDealClick = (deal: DealInfo) => {
    navigate(`/detail/${deal.id}`);
  };

  const tabItems = [
    {
      key: 'hot',
      label: (
        <span>
          <FireOutlined />
          热门特价
        </span>
      ),
      children: (
        <div className="space-y-4">
          {hotDeals.length > 0 ? (
            hotDeals.map(deal => (
              <DealCard
                key={deal.id}
                deal={deal}
                onClick={() => handleDealClick(deal)}
              />
            ))
          ) : (
            <Empty description="暂无热门特价" />
          )}
        </div>
      ),
    },
    {
      key: 'today',
      label: (
        <span>
          <ThunderboltOutlined />
          今日精选
        </span>
      ),
      children: (
        <div className="space-y-4">
          {todayDeals.length > 0 ? (
            todayDeals.map(deal => (
              <DealCard
                key={deal.id}
                deal={deal}
                onClick={() => handleDealClick(deal)}
              />
            ))
          ) : (
            <Empty description="暂无今日特价" />
          )}
        </div>
      ),
    },
  ];

  if (loading) {
    return (
      <Content className="min-h-screen bg-gray-50 py-8">
        <div className="flex justify-center items-center h-96">
          <Spin size="large" tip="加载中..." />
        </div>
      </Content>
    );
  }

  return (
    <Content className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* 欢迎区域 */}
        <div className="mb-8 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg p-8">
          <Title level={2} className="!text-white !mb-4">
            发现全网特价机票
          </Title>
          <Text className="text-lg text-white/90">
            聚合携程、飞猪、去哪儿等平台的特价信息，一键对比，轻松找到最划算的航班
          </Text>
        </div>

        {/* 特性卡片 */}
        <Row gutter={[16, 16]} className="mb-8">
          <Col xs={24} sm={12} md={8}>
            <Card className="text-center hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-3">🎯</div>
              <Title level={4} className="mb-2">智能筛选</Title>
              <Text type="secondary">自动过滤复杂规则，展示真正划算的航班</Text>
            </Card>
          </Col>
          <Col xs={24} sm={12} md={8}>
            <Card className="text-center hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-3">⚡</div>
              <Title level={4} className="mb-2">实时更新</Title>
              <Text type="secondary">特价信息实时同步，不错过任何优惠</Text>
            </Card>
          </Col>
          <Col xs={24} sm={12} md={8}>
            <Card className="text-center hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-3">💰</div>
              <Title level={4} className="mb-2">价格对比</Title>
              <Text type="secondary">同一航班在不同平台的价格一目了然</Text>
            </Card>
          </Col>
        </Row>

        {/* 特价列表 */}
        <Card>
          <div className="mb-6">
            <Title level={3} className="mb-0">
              <TrophyOutlined className="mr-2" />
              特价推荐
            </Title>
            <Text type="secondary">全网优惠，一网打尽</Text>
          </div>
          <Tabs defaultActiveKey="hot" items={tabItems} size="large" />
        </Card>
      </div>
    </Content>
  );
};