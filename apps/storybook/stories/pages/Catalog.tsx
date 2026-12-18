import {
  Badge,
  Card,
  CardHeader,
  CardTitle,
  CardAction,
  CardContent,
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Avatar,
} from '@bezel-labs/tritium';
import { Spark } from './Listening';

const tracks = [
  ['Hours of Blue', 'Juno Bell', '3:24', 'London'],
  ['Side Street', 'Ollie West', '4:18', 'Osaka'],
  ['Violet', 'Amara Gray', '2:52', 'Toronto'],
  ['Signal Fire', 'The Orbits', '3:05', 'Lagos'],
  ['In Transit', 'Nova Park', '3:45', 'Austin'],
];
const shows = [
  ['Soft Focus', 'Mina Ellis', '42:14', 'Seoul'],
  ['Off the Map', 'Ari Costa', '28:12', 'Berlin'],
  ['First Draft', 'June Cole', '36:17', 'Chicago'],
  ['Deep Field', 'Kai Hill', '58:11', 'Paris'],
  ['The Mix', 'Kira Lane', '45:35', 'Sydney'],
];
const tables = {
  tracks: { title: 'Top tracks', headers: ['Track', 'Streams (24h)', 'Change', 'Trend'], rows: tracks },
  shows: { title: 'Top podcasts', headers: ['Podcast', 'Episodes', 'Listens (24h)'], rows: shows },
  recent: {
    title: 'Recent plays',
    headers: ['Title', 'Artist / Host', 'Type', 'Location', 'Duration', 'Played'],
    rows: tracks.flatMap((track, i) => [track, shows[i]]),
  },
};
export function Catalog({
  kind,
  tick,
  query = '',
}: {
  kind: keyof typeof tables;
  tick?: number;
  query?: string;
}) {
  const { title, headers, rows } = tables[kind];
  return (
    <Card id={tick === undefined ? undefined : kind}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardAction>
          <Badge variant="outline">
            {kind === 'recent' ? 'Worldwide' : tick === undefined ? '24 hours' : 'Live'}
          </Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="wave-scroll">
          <Table aria-label={title}>
            <TableHeader>
              {headers.map((h, i) => (
                <TableColumn key={h} isRowHeader={!i}>
                  {h}
                </TableColumn>
              ))}
            </TableHeader>
            <TableBody renderEmptyState={() => 'No matches'}>
              {rows.map(([name, artist, duration, city], i) => {
                if (![name, artist, city].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
                  return null;
                const plays =
                  (kind === 'tracks' ? 8421300 : 1798000) -
                  i * (kind === 'tracks' ? 935124 : 249200) +
                  (tick ?? 0) * (18 - i * 2);
                const columns =
                  kind === 'tracks'
                    ? [
                        plays.toLocaleString('en-US'),
                        ['+12%', '+8%', '−3%', '+5%', '+2%'][i],
                        <div key="trend" style={{ width: 68 }}>
                          <Spark seed={i + 1} />
                        </div>,
                      ]
                    : kind === 'shows'
                      ? [[48, 105, 23, 62, 34][i], plays.toLocaleString('en-US')]
                      : [
                          artist,
                          <Badge key="type" variant="secondary">
                            {i % 2 ? 'Podcast' : 'Music'}
                          </Badge>,
                          city,
                          duration,
                          i ? `${i * 3} min ago` : 'Just now',
                        ];
                return (
                  <TableRow key={name} id={name}>
                    <TableCell>
                      <div className="wave-inline">
                        {kind !== 'recent' && i + 1}
                        <Avatar
                          size="sm"
                          fallback={name[0]}
                          style={{
                            background: `color-mix(in srgb,var(--chart-${(i % 5) + 1}) 25%,var(--background))`,
                          }}
                        />
                        <div>
                          {name}
                          {kind !== 'recent' && <small>{artist}</small>}
                        </div>
                      </div>
                    </TableCell>
                    {columns.map((value, j) => (
                      <TableCell key={headers[j + 1]}>{value}</TableCell>
                    ))}
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
