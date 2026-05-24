import { useNavigate } from 'react-router-dom';
import { Typography, Paper, Box } from '@mui/material';
import { SubscriptionForm } from '../components/SubscriptionForm';
import { createSubscription } from '../api/subscriptions';
import type { CreateSubscriptionInput } from '../types';

export function SubscriptionCreatePage() {
  const navigate = useNavigate();

  const handleSubmit = async (data: CreateSubscriptionInput) => {
    await createSubscription(data);
    navigate('/');
  };

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 3 }}>
        新建订阅
      </Typography>
      <Paper sx={{ p: 3, maxWidth: 560 }}>
        <SubscriptionForm onSubmit={handleSubmit} submitLabel="创建" />
      </Paper>
    </Box>
  );
}
