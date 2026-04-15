/**
 * 格式化工具函数
 */

/**
 * 格式化货币显示
 * @param amount - 金额
 * @returns 格式化后的货币字符串
 */
export const formatCurrency = (amount: number): string => {
  return `¥${amount.toLocaleString('zh-CN')}`;
};

/**
 * 格式化飞行时长
 * @param minutes - 分钟数
 * @returns 格式化后的时长字符串
 */
export const formatDuration = (minutes: number): string => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}小时${mins > 0 ? `${mins}分钟` : ''}`;
};

/**
 * 格式化日期时间
 * @param date - 日期字符串或Date对象
 * @returns 格式化后的日期时间字符串
 */
export const formatDateTime = (date: string | Date): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  const year = d.getFullYear();
  const month = (d.getMonth() + 1).toString().padStart(2, '0');
  const day = d.getDate().toString().padStart(2, '0');
  const hours = d.getHours().toString().padStart(2, '0');
  const minutes = d.getMinutes().toString().padStart(2, '0');
  return `${year}-${month}-${day} ${hours}:${minutes}`;
};

/**
 * 格式化日期
 * @param date - 日期字符串或Date对象
 * @returns 格式化后的日期字符串
 */
export const formatDate = (date: string | Date): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  const year = d.getFullYear();
  const month = (d.getMonth() + 1).toString().padStart(2, '0');
  const day = d.getDate().toString().padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * 格式化折扣显示
 * @param discount - 折扣值（0-1）
 * @returns 格式化后的折扣字符串
 */
export const formatDiscount = (discount: number): string => {
  return `${Math.round(discount * 100)}折`;
};

/**
 * 格式化剩余时间
 * @param date - 截止日期
 * @returns 格式化后的剩余时间字符串
 */
export const formatTimeRemaining = (date: string | Date): string => {
  const now = new Date();
  const target = typeof date === 'string' ? new Date(date) : date;
  const diff = target.getTime() - now.getTime();
  
  if (diff <= 0) {
    return '已结束';
  }
  
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  
  if (days > 0) {
    return `${days}天${hours}小时`;
  } else if (hours > 0) {
    return `${hours}小时${minutes}分钟`;
  } else {
    return `${minutes}分钟`;
  }
};