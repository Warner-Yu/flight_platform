import React, { useState, useEffect } from 'react';
import { Layout, Card, Input, Select, Button, Row, Col, Empty, Spin } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { DealCard } from '../../components/flight/DealCard';
import { DealInfo } from '../../types/flight';
import { mockDeals } from '../../data/mockDeals';
import { CITIES } from '../../constants/cities';
import { AIRLINES } from '../../constants/airlines';
import { useNavigate, useSearchParams } from 'react-router-dom';

const { Content } = Layout;

export const Search: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  const [filteredDeals, setFilteredDeals] = useState<DealInfo[]>([]);
  const [loading, setLoading] = useState(false);
  
  // 搜索表单状态
  const [departureCity, setDepartureCity] = useState<string>('');
  const [arrivalCity, setArrivalCity] = useState<string>('');
  const [airline, setAirline] = useState<string | undefined>();
  const [minPrice, setMinPrice] = useState<number | undefined>();
  const [maxPrice, setMaxPrice] = useState<number | undefined>();

  // 初始化搜索参数
  useEffect(() => {
    const query = searchParams.get('q');
    if (query) {
      // 简单搜索实现
      const lowerQuery = query.toLowerCase();
      const results = mockDeals.filter(deal => 
        deal.flight.departure.city.includes(lowerQuery) ||
        deal.flight.arrival.city.includes(lowerQuery) ||
        deal.flight.flightNumber.toLowerCase().includes(lowerQuery)
      );
      setFilteredDeals(results);
    } else {
      setFilteredDeals(mockDeals);
    }
  }, [searchParams]);

  const handleSearch = () => {
    setLoading(true);
    
    // 模拟搜索延迟
    setTimeout(() => {
      let results = [...mockDeals];
      
      // 城市筛选
      if (departureCity) {
        results = results.filter(d => d.flight.departure.city === departureCity);
      }
      if (arrivalCity) {
        results = results.filter(d => d.flight.arrival.city === arrivalCity);
      }
      
      // 航空公司筛选
      if (airline) {
        results = results.filter(d => d.flight.airlineCode === airline);
      }
      
      // 价格筛选
      if (minPrice !== undefined) {
        results = results.filter(d => d.dealPrice >= minPrice);
      }
      if (maxPrice !== undefined) {
        results = results.filter(d => d.dealPrice <= maxPrice);
      }
      
      setFilteredDeals(results);
      setLoading(false);
    }, 300);
  };

  const handleDealClick = (deal: DealInfo) => {
    navigate(`/detail/${deal.id}`);
  };

  const cityOptions = CITIES.map(city => ({
    label: city.name,
    value: city.name,
  }));

  const airlineOptions = AIRLINES.map(airline => ({
    label: airline.name,
    value: airline.code,
  }));

  return (
    <Content className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* 搜索表单 */}
        <Card className="mb-6 shadow-sm">
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={12} md={6}>
              <label className="block mb-2 text-sm font-medium">出发城市</label>
              <Select
                placeholder="选择出发城市"
                options={cityOptions}
                value={departureCity || undefined}
                onChange={setDepartureCity}
                allowClear
                className="w-full"
              />
            </Col>
            <Col xs={24} sm={12} md={6}>
              <label className="block mb-2 text-sm font-medium">到达城市</label>
              <Select
                placeholder="选择到达城市"
                options={cityOptions}
                value={arrivalCity || undefined}
                onChange={setArrivalCity}
                allowClear
                className="w-full"
              />
            </Col>
            <Col xs={24} sm={12} md={4}>
              <label className="block mb-2 text-sm font-medium">航空公司</label>
              <Select
                placeholder="选择航空公司"
                options={airlineOptions}
                value={airline}
                onChange={setAirline}
                allowClear
                className="w-full"
              />
            </Col>
            <Col xs={24} sm={12} md={8}>
              <label className="block mb-2 text-sm font-medium">价格区间</label>
              <div className="flex space-x-2">
                <Input
                  placeholder="最低价"
                  type="number"
                  value={minPrice || ''}
                  onChange={e => setMinPrice(e.target.value ? Number(e.target.value) : undefined)}
                />
                <Input
                  placeholder="最高价"
                  type="number"
                  value={maxPrice || ''}
                  onChange={e => setMaxPrice(e.target.value ? Number(e.target.value) : undefined)}
                />
              </div>
            </Col>
            <Col xs={24} md={24}>
              <div className="flex justify-end">
                <Button
                  type="primary"
                  icon={<SearchOutlined />}
                  size="large"
                  onClick={handleSearch}
                  loading={loading}
                >
                  搜索特价
                </Button>
              </div>
            </Col>
          </Row>
        </Card>

        {/* 搜索结果 */}
        <Card>
          <div className="mb-4">
            <h3 className="text-xl font-semibold">
              搜索结果
              <span className="ml-2 text-base text-gray-500">
                共 {filteredDeals.length} 条特价
              </span>
            </h3>
          </div>
          
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <Spin size="large" tip="搜索中..." />
            </div>
          ) : filteredDeals.length > 0 ? (
            <div className="space-y-4">
              {filteredDeals.map(deal => (
                <DealCard
                  key={deal.id}
                  deal={deal}
                  onClick={() => handleDealClick(deal)}
                />
              ))}
            </div>
          ) : (
            <Empty description="暂无符合条件的特价机票" />
          )}
        </Card>
      </div>
    </Content>
  );
};