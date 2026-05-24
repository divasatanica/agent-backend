import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Typography,
  Paper,
  Box,
  CircularProgress,
  Alert,
} from '@mui/material';
import { SubscriptionForm } from '../components/SubscriptionForm';
import { fetchSubscription, updateSubscription } from '../api/subscriptions';
import type { Subscription, CreateSubscriptionInput } from '../types';

export function SubscriptionEditPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [sub, setSub] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const numId = parseInt(id!, 10);
    if (isNaN(numId)) {
      setError('Invalid id');
      setLoading(false);
      return;
    }

    fetchSubscription(numId)
      .then(setSub)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (data: CreateSubscriptionInput) => {
    await updateSubscription(parseInt(id!, 10), data);
    navigate('/');
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return <Alert severity="error">加载失败: {error}</Alert>;
  }

  if (!sub) {
    return <Alert severity="warning">订阅不存在</Alert>;
  }

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 3 }}>
        编辑订阅
      </Typography>
      <Paper sx={{ p: 3, maxWidth: 560 }}>
        <SubscriptionForm
          initial={sub}
          onSubmit={handleSubmit}
          submitLabel="更新"
        />
      </Paper>
    </Box>
  );
}
