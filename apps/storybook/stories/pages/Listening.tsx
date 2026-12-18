import { useState } from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
  CardAction,
  Badge,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  Tabs,
  TabList,
  Tab,
  TabPanel,
} from '@bezel-labs/tritium';
import { AreaChart, Area, CartesianGrid, XAxis, PieChart, Pie } from 'recharts';

const ranges = { '1D': 24, '1W': 7, '1M': 30, '3M': 90, '1Y': 365 };
const devices = ['Mobile', 'Speaker', 'Desktop', 'Web', 'Car'].map((name, i) => ({
  name,
  value: [52, 20, 15, 9, 4][i],
  fill: `var(--chart-${i + 1})`,
}));
const stats = [
  ['Monthly active listeners', 184200000, '+8.3%'],
  ['Streams today', 421800000, '+5.2%'],
  ['Premium subscribers', 67200000, '+1.1%'],
  ['Avg. listen time', 0, '+0.4%'],
] as const;
export function Spark({ seed }: { seed: number }) {
  const data = Array.from({ length: 28 }, (_, i) => ({
    value: 20 + i * 0.8 + Math.sin(i * 0.8 + seed) * 6 + Math.cos(i * seed) * 4,
  }));
  return (
    <ChartContainer
      aria-hidden="true"
      style={{ height: 38, width: '100%' }}
      config={{ value: { color: `var(--chart-${1 + (seed % 3)})` } }}
    >
      <AreaChart data={data}>
        <Area
          type="monotone"
          dataKey="value"
          isAnimationActive={false}
          stroke="var(--color-value)"
          fill="var(--color-value)"
          fillOpacity={0.13}
          strokeWidth={2}
        />
      </AreaChart>
    </ChartContainer>
  );
}
export function Metrics({ tick, compact = false }: { tick: number; compact?: boolean }) {
  return (
    <div className={compact ? 'wave-pair' : 'wave-metrics'}>
      {stats.slice(0, compact ? 2 : 4).map(([label, base, delta], i) => (
        <Card key={label}>
          <CardHeader>
            <CardDescription>{label}</CardDescription>
            <CardAction>
              <Badge variant="secondary">{delta}</Badge>
            </CardAction>
          </CardHeader>
          <CardContent>
            <strong className="wave-value">
              {base ? (base + tick * [13, 782, 5][i]).toLocaleString('en-US') : '1h 42m'}
            </strong>
            <Spark seed={i} />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
function History({ range }: { range: keyof typeof ranges }) {
  const count = ranges[range];
  const hourly = range === '1D';
  const data = Array.from({ length: count }, (_, i) => {
    const date = new Date(Date.UTC(2026, 11, 18 - count + i + 1));
    const label = hourly
      ? `${i}:00`
      : date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
    const scale = hourly ? 1 / 24 : 1;
    return {
      label,
      music:
        Math.round(scale * (210 + (85 * i) / count + 34 * Math.cos(i * 0.86) + 18 * Math.sin(i * 13))) *
        1000000,
      podcasts: Math.round(scale * (92 + (25 * i) / count + 15 * Math.sin(i * 0.9))) * 1000000,
    };
  });
  const total = data.reduce((sum, d) => sum + d.music + d.podcasts, 0);
  return (
    <>
      <strong className="wave-value">
        {Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 2 }).format(total)} streams
      </strong>
      <ChartContainer
        style={{ height: 232, width: '100%' }}
        config={{ music: { label: 'Music' }, podcasts: { label: 'Podcasts' } }}
      >
        <AreaChart data={data} accessibilityLayer margin={{ top: 12, right: 20, left: 20 }}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="label" minTickGap={28} tickLine={false} axisLine={false} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent />} />
          {['music', 'podcasts'].map((key) => (
            <Area
              key={key}
              type="monotone"
              dataKey={key}
              stroke={`var(--color-${key})`}
              strokeWidth={2}
              fill={`var(--color-${key})`}
              fillOpacity={0.16}
              isAnimationActive={false}
            />
          ))}
        </AreaChart>
      </ChartContainer>
    </>
  );
}
export function Listening() {
  const [range, setRange] = useState<keyof typeof ranges>('1M');
  return (
    <div className="wave-charts">
      <Card>
        <CardContent>
          <Tabs selectedKey={range} onSelectionChange={(key) => setRange(key as keyof typeof ranges)}>
            <div className="wave-row">
              <CardTitle>Listening history</CardTitle>
              <TabList aria-label="Time range">
                {Object.keys(ranges).map((key) => (
                  <Tab key={key} id={key}>
                    {key}
                  </Tab>
                ))}
              </TabList>
            </div>
            <TabPanel id={range}>
              <History range={range} />
            </TabPanel>
          </Tabs>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Streams by device</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer
            style={{ width: '100%', height: 155 }}
            config={Object.fromEntries(devices.map((d) => [d.name, { label: d.name, color: d.fill }]))}
          >
            <PieChart accessibilityLayer>
              <Pie
                data={devices}
                nameKey="name"
                dataKey="value"
                innerRadius="65%"
                outerRadius="95%"
                paddingAngle={2}
                isAnimationActive={false}
              />
              <ChartTooltip content={<ChartTooltipContent hideLabel nameKey="name" />} />
            </PieChart>
          </ChartContainer>
          {devices.map((d) => (
            <div key={d.name} className="wave-row">
              <span>
                <span style={{ color: d.fill }}>●</span> {d.name}
              </span>
              <b>{d.value}%</b>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
