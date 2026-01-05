import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, TrendingDown, AlertTriangle, DollarSign } from 'lucide-react';
import { useProducts } from '@/context/ProductContext';
import { getStockStatus } from '@/types/product';
import { AppLayout } from '@/components/layout/AppLayout';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { CategoryChart } from '@/components/dashboard/CategoryChart';
import { QuickActions } from '@/components/dashboard/QuickActions';
import { LowStockList } from '@/components/dashboard/LowStockList';

const Dashboard: React.FC = () => {
  const { products } = useProducts();

  const totalProducts = products.length;
  const lowStockCount = products.filter(p => getStockStatus(p.quantity) === 'low-stock').length;
  const outOfStockCount = products.filter(p => getStockStatus(p.quantity) === 'out-of-stock').length;
  const totalValue = products.reduce((sum, p) => sum + (p.sellingPrice * p.quantity), 0);

  const categoryData = ['Men', 'Women', 'Kids', 'Accessories'].map(cat => ({
    name: cat,
    value: products.filter(p => p.category === cat).length,
  })).filter(d => d.value > 0);

  return (
    <AppLayout>
      <div className="p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Overview of your clothing inventory</p>
        </div>

        {/* Stats Grid */}
        <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            title="Total Products"
            value={totalProducts}
            icon={Package}
            description="Items in inventory"
          />
          <StatsCard
            title="Low Stock"
            value={lowStockCount}
            icon={TrendingDown}
            variant="warning"
            description="Need restocking"
          />
          <StatsCard
            title="Out of Stock"
            value={outOfStockCount}
            icon={AlertTriangle}
            variant="danger"
            description="Requires attention"
          />
          <StatsCard
            title="Total Value"
            value={`$${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}`}
            icon={DollarSign}
            variant="success"
            description="Retail value"
          />
        </div>

        {/* Content Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <QuickActions />
            <CategoryChart data={categoryData} />
          </div>
          <div>
            <LowStockList products={products} />
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default Dashboard;
