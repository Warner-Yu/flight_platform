import React from 'react';
import { Layout, Menu, Input } from 'antd';
import { HomeOutlined, SearchOutlined, UserOutlined, StarOutlined } from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';

const { Header: AntHeader } = Layout;
const { Search } = Input;

export const Header: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      key: '/',
      icon: <HomeOutlined />,
      label: '首页',
    },
    {
      key: '/search',
      icon: <SearchOutlined />,
      label: '搜索',
    },
    {
      key: '/favorites',
      icon: <StarOutlined />,
      label: '收藏',
    },
    {
      key: '/profile',
      icon: <UserOutlined />,
      label: '个人中心',
    },
  ];

  const onMenuClick = ({ key }: { key: string }) => {
    navigate(key);
  };

  const onSearch = (value: string) => {
    if (value.trim()) {
      navigate(`/search?q=${encodeURIComponent(value)}`);
    }
  };

  return (
    <AntHeader className="bg-white shadow-md px-0">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-full">
        <div className="flex items-center space-x-8">
          <div
            className="text-2xl font-bold text-primary cursor-pointer flex items-center"
            onClick={() => navigate('/')}
          >
            <span className="mr-2">✈️</span>
            <span>特价机票</span>
          </div>
          <Menu
            theme="light"
            mode="horizontal"
            selectedKeys={[location.pathname]}
            items={menuItems}
            onClick={onMenuClick}
            className="border-none min-w-0"
          />
        </div>
        <div className="flex items-center space-x-4">
          <Search
            placeholder="搜索航线、城市、航班号"
            allowClear
            onSearch={onSearch}
            style={{ width: 300 }}
          />
        </div>
      </div>
    </AntHeader>
  );
};