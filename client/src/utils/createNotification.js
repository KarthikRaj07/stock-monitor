import { v4 as uuidv4 } from 'uuid';

/**
 * createNotificationFor(stock, type)
 * type: 'low-stock' | 'out-of-stock'
 */
export default function createNotificationFor(stock, type) {
  const now = Date.now();
  const title = type === 'out-of-stock' ? 'Out of Stock' : 'Low Stock';
  const message = type === 'out-of-stock'
    ? `${stock.name} is completely out of stock! Restocking required.`
    : `${stock.name} has only ${stock.quantity} units left. Consider restocking ${Math.max(stock.lowThreshold - stock.quantity, 0)} units.`;

  return {
    id: uuidv4(),
    key: `${stock.id}_${type}`,
    type,
    title,
    message,
    stockId: stock.id,
    createdAt: now,
    read: false
  };
}
