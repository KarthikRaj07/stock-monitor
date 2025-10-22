import { useContext } from 'react';
import { StocksContext } from '../context/StocksContext';

export default function useStocks() {
  const ctx = useContext(StocksContext);
  if (!ctx) throw new Error('useStocks must be used inside StocksProvider');
  return ctx;
}
