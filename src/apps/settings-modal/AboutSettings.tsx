import * as React from 'react';
import { Box, Card, Typography, Avatar, Grid, Chip, Divider } from '@mui/joy';
import EmailIcon from '@mui/icons-material/Email';
import LanguageIcon from '@mui/icons-material/Language';
import ChatIcon from '@mui/icons-material/Chat';
import MemoryIcon from '@mui/icons-material/Memory';
import ForumIcon from '@mui/icons-material/Forum';

export function AboutSettings() {
  return (
    <Box sx={{ p: { xs: 2, md: 4 }, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
      {/* Icon with gradient */}
      <Box
        sx={{
          width: 80,
          height: 80,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
          mb: 1,
        }}
      >
        <MemoryIcon sx={{ fontSize: 48, color: 'white' }} />
      </Box>

      <Typography level="h3" sx={{ fontWeight: 'bold' }}>
        Aittco AI Workbench
      </Typography>

      <Chip variant="soft" size="sm">
        v1.0.3
      </Chip>

      <Typography
        level="body-md"
        sx={{
          textAlign: 'center',
          maxWidth: 550,
          color: 'text.secondary',
          lineHeight: 1.7,
          mt: 1,
        }}
      >
        Aittco AI Workbench 是您连接全球顶尖 AI 能力的智能枢纽。我们支持一键聚合 OpenAI、Anthropic、Gemini 及多种本地模型，打造真正的多模型协作体验。凭借强大的全自动网页抓取与多格式文档解析引擎（支持 PDF、Excel、图片），您可以轻松实现海量信息的归纳与创作。结合创新的语音通话交互与精准的自定义角色设置，Aittco AI Workbench 致力于通过前沿技术重塑您的工作流程，为您开启无限的创造空间。
      </Typography>

      <Typography
        level="body-xs"
        sx={{
          color: 'danger.plainColor',
          textAlign: 'center',
          maxWidth: 500,
          background: 'rgba(var(--joy-palette-danger-mainChannel) / 0.05)',
          p: 1.5,
          borderRadius: 'md',
          border: '1px solid',
          borderColor: 'danger.softBorder',
          mt: 1,
        }}
      >
        ⚠️ 本站 API 仅适用于技术测试和体验目的，请自觉遵守您当地的法律法规，切勿用于任何非法用途。本站不承担任何因违规使用产生的法律责任。
      </Typography>

      <Grid container spacing={2} sx={{ width: '100%', maxWidth: 600, mt: 2 }}>
        <Grid xs={12} sm={6}>
          <Card variant="soft" orientation="horizontal" sx={{ gap: 1.5, alignItems: 'center', py: 1.5 }}>
            <Avatar color="primary" variant="soft">
              <EmailIcon />
            </Avatar>
            <Box>
              <Typography level="body-xs" sx={{ color: 'text.tertiary' }}>邮箱</Typography>
              <Typography level="body-sm" sx={{ fontWeight: 'md' }}>aigclee@sina.com</Typography>
            </Box>
          </Card>
        </Grid>
        <Grid xs={12} sm={6}>
          <Card variant="soft" orientation="horizontal" sx={{ gap: 1.5, alignItems: 'center', py: 1.5 }}>
            <Avatar color="success" variant="soft">
              <LanguageIcon />
            </Avatar>
            <Box>
              <Typography level="body-xs" sx={{ color: 'text.tertiary' }}>官网</Typography>
              <Typography level="body-sm" sx={{ fontWeight: 'md' }}>api.aittco.com</Typography>
            </Box>
          </Card>
        </Grid>
        <Grid xs={12} sm={6}>
          <Card variant="soft" orientation="horizontal" sx={{ gap: 1.5, alignItems: 'center', py: 1.5 }}>
            <Avatar color="warning" variant="soft">
              <ChatIcon />
            </Avatar>
            <Box>
              <Typography level="body-xs" sx={{ color: 'text.tertiary' }}>微信</Typography>
              <Typography level="body-sm" sx={{ fontWeight: 'md' }}>lidaye0726</Typography>
            </Box>
          </Card>
        </Grid>
        <Grid xs={12} sm={6}>
          <Card variant="soft" orientation="horizontal" sx={{ gap: 1.5, alignItems: 'center', py: 1.5 }}>
            <Avatar color="neutral" variant="soft">
              <ForumIcon />
            </Avatar>
            <Box>
              <Typography level="body-xs" sx={{ color: 'text.tertiary' }}>QQ</Typography>
              <Typography level="body-sm" sx={{ fontWeight: 'md' }}>755899566</Typography>
            </Box>
          </Card>
        </Grid>
      </Grid>

      <Typography level="body-xs" sx={{ color: 'text.tertiary', mt: 4, mb: 2 }}>
        © 2025 Aittco Team. All rights reserved.
      </Typography>
    </Box>
  );
}
