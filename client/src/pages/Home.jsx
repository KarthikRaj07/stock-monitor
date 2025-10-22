import React, { useState } from 'react';
import useStocks from '../hooks/useStocks';
import HeaderStats from '../components/HeaderStats';
import SearchBar from '../components/SearchBar';
import StockCard from '../components/StockCard';

export default function Home() {
  const { stocks, updateStockQuantity } = useStocks();
  const [q, setQ] = useState('');

  const filtered = stocks.filter(s =>
    s.name.toLowerCase().includes(q.toLowerCase()) ||
    s.category.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div>
      <HeaderStats stocks={stocks} />
      <SearchBar value={q} onChange={setQ} />
      <div className="stock-grid">
        {filtered.map(s => (
          <StockCard key={s.id} item={s} onChangeQty={updateStockQuantity} />
        ))}
      </div>
    </div>
  );
}
