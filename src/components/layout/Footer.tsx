import React from 'react';
import { Layout } from 'antd';

const { Footer: AntFooter } = Layout;

export const Footer: React.FC = () => {
  return (
    <AntFooter className="bg-gray-800 text-white text-center py-6">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-4">
          <h3 className="text-lg font-bold mb-2">特价机票发现平台</h3>
          <p className="text-gray-400 text-sm">
            聚合全网特价机票，助您轻松找到最划算的航班
          </p>
        </div>
        <div className="border-t border-gray-700 pt-4 text-gray-400 text-sm">
          <p>&copy; 2024 特价机票发现平台. All rights reserved.</p>
          <p className="mt-2">
            本平台仅作为信息聚合工具，不直接销售机票
          </p>
        </div>
      </div>
    </AntFooter>
  );
};