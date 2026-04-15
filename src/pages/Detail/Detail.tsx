import React, { useEffect, useState } from 'react';
import { Layout, Card, Descriptions, Tag, Button, Row, Col, Alert, Divider, Space, Typography } from 'antd';
import { ArrowLeftOutlined, ShoppingCartOutlined, HeartOutlined } from '@ant-design/icons';
import { DealInfo } from '../../types/flight';
import { getDealById } from '../../data/mockDeals';
import { formatCurrency, formatDuration, formatTimeRemaining, formatDate } from '../../utils/formatUtils';
import { useNavigate, useParams } from 'react-router-dom';

const { Content } = Layout;
const { Title, Text } = Typography;

export const Detail: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [deal, setDeal] = useState<DealInfo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      const dealData = getDealById(id);
      setDeal(dealData || null);
      setLoading(false);
    }
  }, [id]);

  if (loading) {
    return (
      <Content className="min-h-screen bg-gray-50 py-8">
        <div className="flex justify-center items-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p>加载中...</p>
          </div>
        </div>
      </Content>
    );
  }

  if (!deal) {
    return (
      <Content className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <Title level={2}>特价信息不存在</Title>
          <Button type="primary" onClick={() => navigate('/')}>
            返回首页
          </Button>
        </div>
      </Content>
    );
  }

  const { flight, dealPrice, originalPrice, discountPercent, validUntil, rules, tags, source } = deal;

  const sourceLabels = {
    ctrip: '携程',
    fliggy: '飞猪',
    qunar: '去哪儿',
    airline: '航司官网',
  };

  return (
    <Content className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* 返回按钮 */}
        <Button
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate(-1)}
          className="mb-4"
        >
          返回
        </Button>

        <Row gutter={[16, 16]}>
          {/* 左侧：航班详情 */}
          <Col xs={24} lg={16}>
            <Card>
              {/* 特价标签 */}
              <div className="mb-4 flex flex-wrap gap-2">
                {tags.map((tag, index) => (
                  <Tag key={index} color="orange" className="text-base px-3 py-1">
                    {tag}
                  </Tag>
                ))}
              </div>

              {/* 价格信息 */}
              <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-lg p-6 mb-6">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="text-lg text-white/80 mb-1">
                      原价: {formatCurrency(originalPrice)}
                    </div>
                    <div className="text-4xl font-bold mb-2">
                      {formatCurrency(dealPrice)}
                    </div>
                    <div className="text-xl font-semibold">
                      {discountPercent}% OFF
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-white/80 mb-1">来源</div>
                    <div className="text-2xl font-bold">{sourceLabels[source]}</div>
                  </div>
                </div>
              </div>

              {/* 航班信息 */}
              <div className="mb-6">
                <Title level={3} className="mb-4">航班信息</Title>
                <Descriptions bordered column={2}>
                  <Descriptions.Item label="航空公司" span={2}>
                    <span className="font-semibold">{flight.airline}</span>
                    <span className="ml-2 text-gray-500">{flight.flightNumber}</span>
                  </Descriptions.Item>
                  <Descriptions.Item label="出发城市">
                    {flight.departure.city}
                  </Descriptions.Item>
                  <Descriptions.Item label="到达城市">
                    {flight.arrival.city}
                  </Descriptions.Item>
                  <Descriptions.Item label="出发机场">
                    {flight.departure.airport} {flight.departure.terminal}
                  </Descriptions.Item>
                  <Descriptions.Item label="到达机场">
                    {flight.arrival.airport} {flight.arrival.terminal}
                  </Descriptions.Item>
                  <Descriptions.Item label="出发时间">
                    {flight.departure.time} ({formatDate(flight.departure.date)})
                  </Descriptions.Item>
                  <Descriptions.Item label="到达时间">
                    {flight.arrival.time} ({formatDate(flight.arrival.date)})
                  </Descriptions.Item>
                  <Descriptions.Item label="飞行时长" span={2}>
                    {formatDuration(flight.duration)}
                  </Descriptions.Item>
                  <Descriptions.Item label="机型" span={2}>
                    {flight.aircraftType}
                  </Descriptions.Item>
                  <Descriptions.Item label="经停">
                    {flight.stops === 0 ? '直飞' : `${flight.stops} 次经停`}
                  </Descriptions.Item>
                  <Descriptions.Item label="余票">
                    <span className="text-green-600 font-semibold">
                      {flight.availableSeats} 张
                    </span>
                  </Descriptions.Item>
                </Descriptions>
              </div>

              {/* 特价规则 */}
              <div className="mb-6">
                <Title level={3} className="mb-4">特价规则</Title>
                <Alert
                  message="请注意以下规则"
                  description={
                    <ul className="mt-2 space-y-2">
                      {rules.map((rule, index) => (
                        <li key={index} className="flex items-start">
                          <span className="mr-2">•</span>
                          <span>{rule.description}</span>
                        </li>
                      ))}
                    </ul>
                  }
                  type="warning"
                  showIcon
                />
              </div>

              {/* 时间限制 */}
              <div>
                <Title level={3} className="mb-4">时间限制</Title>
                <Alert
                  message="特价截止时间"
                  description={formatTimeRemaining(validUntil)}
                  type="error"
                  showIcon
                />
              </div>
            </Card>
          </Col>

          {/* 右侧：价格对比和操作 */}
          <Col xs={24} lg={8}>
            <Card>
              <Title level={3} className="mb-4">价格对比</Title>
              
              {/* 模拟价格对比 */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between items-center p-3 bg-blue-50 rounded border-2 border-blue-500">
                  <span className="font-semibold text-blue-700">
                    {sourceLabels[source]}
                  </span>
                  <span className="text-xl font-bold text-red-600">
                    {formatCurrency(dealPrice)}
                  </span>
                </div>
                
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                  <span className="text-gray-600">携程</span>
                  <span className="text-gray-900 font-semibold">
                    {formatCurrency(Math.floor(dealPrice * 1.05))}
                  </span>
                </div>
                
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                  <span className="text-gray-600">飞猪</span>
                  <span className="text-gray-900 font-semibold">
                    {formatCurrency(Math.floor(dealPrice * 1.08))}
                  </span>
                </div>
                
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                  <span className="text-gray-600">去哪儿</span>
                  <span className="text-gray-900 font-semibold">
                    {formatCurrency(Math.floor(dealPrice * 1.03))}
                  </span>
                </div>
              </div>

              <Divider />

              {/* 操作按钮 */}
              <Space direction="vertical" size="large" className="w-full">
                <Button
                  type="primary"
                  size="large"
                  icon={<ShoppingCartOutlined />}
                  block
                  onClick={() => window.open('#', '_blank')}
                >
                  立即购买
                </Button>
                <Button
                  size="large"
                  icon={<HeartOutlined />}
                  block
                >
                  收藏特价
                </Button>
                <Button
                  size="large"
                  block
                  onClick={() => navigate('/search')}
                >
                  查看更多特价
                </Button>
              </Space>

              <Divider />

              {/* 温馨提示 */}
              <div>
                <Text type="secondary" className="text-sm">
                  <strong>温馨提示：</strong>
                  <br />
                  • 价格和余票信息实时变动，请以实际购买时为准
                  <br />
                  • 特价票通常有较严格的退改签规则
                  <br />
                  • 建议在确认行程后再进行购买
                </Text>
              </div>
            </Card>
          </Col>
        </Row>
      </div>
    </Content>
  );
};