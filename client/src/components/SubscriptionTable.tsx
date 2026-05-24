import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Chip,
  Button,
  Link,
  Box,
  Typography,
} from '@mui/material';
import type { Subscription } from '../types';

const categoryColorMap: Record<string, 'default' | 'primary' | 'warning' | 'success'> = {
  General: 'default',
  News: 'primary',
  Finance: 'warning',
  Blog: 'success',
};

interface Props {
  subscriptions: Subscription[];
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

export function SubscriptionTable({ subscriptions, onEdit, onDelete }: Props) {
  if (subscriptions.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 6 }}>
        <Typography color="text.secondary">
          暂无订阅，点击左侧"新建订阅"开始
        </Typography>
      </Box>
    );
  }

  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>标题</TableCell>
          <TableCell>URL</TableCell>
          <TableCell>类别</TableCell>
          <TableCell>类型</TableCell>
          <TableCell>最后抓取</TableCell>
          <TableCell width={140}>操作</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {subscriptions.map((sub) => (
          <TableRow key={sub.id} hover>
            <TableCell sx={{ fontWeight: 600 }}>{sub.title}</TableCell>
            <TableCell sx={{ maxWidth: 260 }}>
              <Link
                href={sub.resolved_url}
                target="_blank"
                rel="noopener noreferrer"
                underline="hover"
                sx={{ fontSize: 13 }}
                title={sub.resolved_url}
              >
                {sub.url}
              </Link>
            </TableCell>
            <TableCell>
              <Chip
                label={sub.category}
                size="small"
                color={categoryColorMap[sub.category] || 'default'}
              />
            </TableCell>
            <TableCell>
              <Chip
                label={sub.subscription_type}
                size="small"
                variant="outlined"
                color={sub.subscription_type === 'rsshub' ? 'secondary' : 'error'}
              />
            </TableCell>
            <TableCell sx={{ fontSize: 13, color: 'text.secondary' }}>
              {sub.last_fetched
                ? new Date(sub.last_fetched).toLocaleString('zh-CN')
                : '—'}
            </TableCell>
            <TableCell>
              <Button
                size="small"
                variant="outlined"
                onClick={() => onEdit(sub.id)}
                sx={{ mr: 0.5 }}
              >
                编辑
              </Button>
              <Button
                size="small"
                variant="outlined"
                color="error"
                onClick={() => onDelete(sub.id)}
              >
                删除
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
