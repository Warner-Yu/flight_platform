import React from 'react';
import { Card, Tag, Button } from 'antd';
import { ClockCircleOutlined, ArrowRightOutlined } from '@ant-design/icons';
import { DealInfo } from '../../types/flight';
import { formatCurrency, formatDuration, formatTimeRemaining } from '../../utils/formatUtils';

interface DealCardProps {
  deal: DealInfo;
  onClick?: () => void;
}

export const DealCard: React.FC<DealCardProps> = ({ deal, onClick }) => {
  const { flight, discountPercent, dealPrice, originalPrice, validUntil, tags, source } = deal;
  
  const sourceLabels = {
    ctrip: '携程',
    fliggy: '飞猪',
    qunar: '去哪儿',
    airline: '航司官网',
  };

  return (
    <Card
      hoverable
      className="mb-4 shadow-sm hover:shadow-md transition-shadow"
      onClick={onClick}
    >
      <div className="flex justify-between items-start">
        {/* 航班信息 */}
        <div className="flex-1">
          <div className="flex items-center mb-2">
            <span className="text-lg font-semibold mr-2">{flight.airline}</span>
            <span className="text-gray-500">{flight.flightNumber}</span>
            <Tag color="blue" className="ml-2">{sourceLabels[source]}</Tag>
          </div>
          
          <div className="flex items-center mb-2">
            <div className="text-center">
              <div className="text-2xl font-bold">{flight.departure.time}</div>
              <div className="text-gray-600">{flight.departure.city}</div>
            </div>
            <div className="mx-4 flex-1 flex items-center justify-center">
              <div className="flex items-center text-gray-400">
                <ArrowRightOutlined className="mx-2" />
                <span className="text-sm">{formatDuration(flight.duration)}</span>
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{flight.arrival.time}</div>
              <div className="text-gray-600">{flight.arrival.city}</div>
            </div>
          </div>
          
          <div className="flex items-center text-sm text-gray-500 mb-2">
            <ClockCircleOutlined className="mr-1" />
            <span>剩余时间: {formatTimeRemaining(validUntil)}</span>
            {flight.stops > 0 && (
              <span className="ml-4">
                {flight.stops === 1 ? '经停 1 次' : '经停 2 次'}
              </span>
            )}
            <span className="ml-4">余票: {flight.availableSeats} 张</span>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <Tag key={index} color="orange">
                {tag}
              </Tag>
            ))}
          </div>
        </div>
        
        {/* 价格信息 */}
        <div className="text-right ml-6">
          <div className="text-gray-400 line-through text-sm">
            {formatCurrency(originalPrice)}
          </div>
          <div className="text-3xl font-bold text-red-600 mb-1">
            {formatCurrency(dealPrice)}
          </div>
          <div className="text-red-500 font-semibold mb-2">
            {discountPercent}% OFF
          </div>
          <Button type="primary" size="large" block>
            立即查看
          </Button>
        </div>
      </div>
    </Card>
  );
};