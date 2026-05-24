import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Paper,
  CircularProgress,
  Alert,
  type SelectChangeEvent,
} from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import { useSubscriptions } from '../hooks/useSubscriptions';
import { SubscriptionTable } from '../components/SubscriptionTable';
import { ConfirmDialog } from '../components/ConfirmDialog';

export function SubscriptionListPage() {
  const { subscriptions, loading, error, load, remove } = useSubscriptions();
  const navigate = useNavigate();
  const [categoryFilter, setCategoryFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const filtered = subscriptions.filter((s) => {
    if (categoryFilter && s.category !== categoryFilter) return false;
    if (typeFilter && s.subscription_type !== typeFilter) return false;
    return true;
  });

  const handleDelete = async () => {
    if (deleteId === null) return;
    await remove(deleteId);
    setDeleteId(null);
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Alert severity="error" sx={{ mb: 2 }}>
          加载失败: {error}
        </Alert>
        <Button variant="outlined" onClick={load}>
          重试
        </Button>
      </Box>
    );
  }

  return (
    <Box>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 3,
        }}
      >
        <Typography variant="h5">
          订阅列表 ({subscriptions.length})
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => navigate('/new')}
        >
          新建订阅
        </Button>
      </Box>

      <Paper sx={{ p: 2, mb: 2, display: 'flex', gap: 2 }}>
        <FormControl size="small" sx={{ minWidth: 140 }}>
          <InputLabel>类别</InputLabel>
          <Select
            value={categoryFilter}
            label="类别"
            onChange={(e: SelectChangeEvent) =>
              setCategoryFilter(e.target.value)
            }
          >
            <MenuItem value="">全部类别</MenuItem>
            <MenuItem value="General">General</MenuItem>
            <MenuItem value="News">News</MenuItem>
            <MenuItem value="Finance">Finance</MenuItem>
            <MenuItem value="Blog">Blog</MenuItem>
          </Select>
        </FormControl>
        <FormControl size="small" sx={{ minWidth: 140 }}>
          <InputLabel>类型</InputLabel>
          <Select
            value={typeFilter}
            label="类型"
            onChange={(e: SelectChangeEvent) => setTypeFilter(e.target.value)}
          >
            <MenuItem value="">全部类型</MenuItem>
            <MenuItem value="rsshub">RSSHub</MenuItem>
            <MenuItem value="raw">Raw</MenuItem>
          </Select>
        </FormControl>
      </Paper>

      <Paper>
        <SubscriptionTable
          subscriptions={filtered}
          onEdit={(id) => navigate(`/edit/${id}`)}
          onDelete={(id) => setDeleteId(id)}
        />
      </Paper>

      <ConfirmDialog
        open={deleteId !== null}
        title="确认删除"
        message="删除后不可恢复，确认删除该订阅？"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </Box>
  );
}
