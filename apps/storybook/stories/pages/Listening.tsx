import { readToken, useTokenVersion } from '../../foundations/token-environment';
import { PageText } from './PageText';
import { useState } from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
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
import { AreaChart, Area, CartesianGrid, XAxis, YAxis, PieChart, Pie } from 'recharts';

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
      className="wave-chart wave-spark"
      config={{ value: { color: `var(--chart-${1 + (seed % 3)})` } }}
    >
      <AreaChart data={data}>
        <Area
          type="monotone"
          dataKey="value"
          isAnimationActive={false}
          stroke="var(--color-value)"
          fill="var(--color-value)"
          fillOpacity="var(--opacity-faint)"
          strokeWidth="var(--border-2)"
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
          </CardHeader>
          <CardContent>
            <PageText scale="4xl" as="strong">
              {base ? (base + tick * [13, 782, 5][i]).toLocaleString('en-US') : '1h 42m'}
            </PageText>
            <PageText scale="lg" as="div" className="wave-delta">
              <Badge variant="secondary">{delta}</Badge> {i === 1 ? 'vs. yesterday' : 'vs. last month'}
            </PageText>
            <Spark seed={i} />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
// Recharts expects pixel numbers for axis spacing. Bezel emits --size-* in px.
function spacing(key: string) {
  const value = readToken('--size-' + key);
  return value ? Number.parseFloat(value) : undefined;
}

function History({ range }: { range: keyof typeof ranges }) {
  useTokenVersion();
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
      <PageText scale="4xl" as="strong">
        {Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 2 }).format(total)} streams
      </PageText>
      <ChartContainer
        className="wave-chart wave-history"
        config={{ music: { label: 'Music' }, podcasts: { label: 'Podcasts' } }}
      >
        <AreaChart
          data={data}
          accessibilityLayer
          margin={{ top: spacing('3'), right: spacing('5'), left: spacing('0'), bottom: spacing('1') }}
        >
          <CartesianGrid vertical={false} />
          <YAxis
            width={spacing('12')}
            tickCount={4}
            tickFormatter={(value) => (value === 0 ? '0' : value / 1e6 + 'M')}
            tickLine={false}
            axisLine={false}
          />
          <XAxis dataKey="label" minTickGap={spacing('7')} tickLine={false} axisLine={false} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent />} />
          {['music', 'podcasts'].map((key) => (
            <Area
              key={key}
              type="monotone"
              dataKey={key}
              stroke={`var(--color-${key})`}
              strokeWidth="var(--border-2)"
              fill={`var(--color-${key})`}
              fillOpacity="var(--opacity-faint)"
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
              <TabList className="wave-ranges" aria-label="Time range">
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
      <Card id="devices">
        <CardHeader>
          <CardTitle>Streams by device</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer
            className="wave-chart wave-devices"
            config={Object.fromEntries(devices.map((d) => [d.name, { label: d.name, color: d.fill }]))}
          >
            <PieChart accessibilityLayer>
              <Pie
                data={devices}
                nameKey="name"
                dataKey="value"
                innerRadius="65%"
                outerRadius="95%"
                isAnimationActive={false}
              />
              <ChartTooltip content={<ChartTooltipContent hideLabel nameKey="name" />} />
            </PieChart>
          </ChartContainer>
          {devices.map((d) => (
            <div key={d.name} className="wave-row">
              <span>
                <svg width="var(--size-2)" height="var(--size-2)" aria-hidden="true" viewBox="0 0 8 8">
                  <circle cx="4" cy="4" r="4" fill={d.fill} />
                </svg>{' '}
                {d.name}
              </span>
              <PageText as="span">{d.value}%</PageText>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
