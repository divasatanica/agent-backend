import { useState } from 'react';
import {
  Box,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  Alert,
  type SelectChangeEvent,
} from '@mui/material';
import type { CreateSubscriptionInput, Subscription } from '../types';

interface Props {
  initial?: Subscription;
  onSubmit: (data: CreateSubscriptionInput) => Promise<void>;
  submitLabel?: string;
}

export function SubscriptionForm({
  initial,
  onSubmit,
  submitLabel = '保存',
}: Props) {
  const [url, setUrl] = useState(initial?.url ?? '');
  const [title, setTitle] = useState(initial?.title ?? '');
  const [subscriptionType, setSubscriptionType] = useState<'rsshub' | 'raw'>(
    initial?.subscription_type ?? 'rsshub',
  );
  const [category, setCategory] = useState(initial?.category ?? 'General');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!url.trim() || !title.trim()) {
      setError('URL 和标题为必填项');
      return;
    }

    setSaving(true);
    try {
      await onSubmit({
        url: url.trim(),
        title: title.trim(),
        subscription_type: subscriptionType,
        category,
      });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ maxWidth: 520 }}>
      <TextField
        fullWidth
        label={subscriptionType === 'rsshub' ? 'RSSHub Path' : 'URL'}
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder={
          subscriptionType === 'rsshub'
            ? '/weibo/user/xxx'
            : 'https://example.com/feed.xml'
        }
        margin="normal"
        required
      />

      <TextField
        fullWidth
        label="标题"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="订阅展示名称"
        margin="normal"
        required
      />

      <FormControl fullWidth margin="normal">
        <InputLabel>订阅类型</InputLabel>
        <Select
          value={subscriptionType}
          label="订阅类型"
          onChange={(e: SelectChangeEvent) =>
            setSubscriptionType(e.target.value as 'rsshub' | 'raw')
          }
        >
          <MenuItem value="rsshub">RSSHub</MenuItem>
          <MenuItem value="raw">Raw (直链)</MenuItem>
        </Select>
      </FormControl>

      <FormControl fullWidth margin="normal">
        <InputLabel>类别</InputLabel>
        <Select
          value={category}
          label="类别"
          onChange={(e: SelectChangeEvent) => setCategory(e.target.value)}
        >
          <MenuItem value="General">General</MenuItem>
          <MenuItem value="News">News</MenuItem>
          <MenuItem value="Finance">Finance</MenuItem>
          <MenuItem value="Blog">Blog</MenuItem>
        </Select>
      </FormControl>

      {error && (
        <Alert severity="error" sx={{ mt: 1 }}>
          {error}
        </Alert>
      )}

      <Button
        type="submit"
        variant="contained"
        disabled={saving}
        sx={{ mt: 2 }}
      >
        {saving ? '保存中...' : submitLabel}
      </Button>
    </Box>
  );
}
