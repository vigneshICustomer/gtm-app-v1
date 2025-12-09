import MetricCard from "./MetricsCard";

const MetricsSections = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
      <MetricCard
        title="Add to Cart Rate"
        value="7.9%"
        change={2.5}
        trend="up"
      />
      <MetricCard
        title="Average Order Size"
        value="$124.77"
        change={1.8}
        trend="up"
      />
      <MetricCard
        title="% Conversion"
        value="2.09%"
        change={2.7}
        trend="down"
      />
      <MetricCard
        title="% Abandoned Cart"
        value="34.1%"
        change={2.8}
        trend="up"
      />
      <MetricCard
        title="% Abandoned Checkout"
        value="14.6%"
        change={6.7}
        trend="up"
      />
    </div>
  );
};

export default MetricsSections;
