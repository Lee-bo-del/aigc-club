import * as React from 'react';

import { Box, Button, Card, CardContent, IconButton, ListItemDecorator, Typography } from '@mui/joy';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import ChatIcon from '@mui/icons-material/Chat';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import MicIcon from '@mui/icons-material/Mic';
import WarningRoundedIcon from '@mui/icons-material/WarningRounded';

import { useSpeexGlobalEngine } from '~/modules/speex/store-module-speex';

import { PhVoice } from '~/common/components/icons/phosphor/PhVoice';
import { animationColorRainbow } from '~/common/util/animUtils';
import { navigateBack } from '~/common/app.routes';
import { optimaOpenPreferences } from '~/common/layout/optima/useOptima';
import { useCapabilityBrowserSpeechRecognition } from '~/common/components/useCapabilities';
import { useChatStore } from '~/common/stores/chat/store-chats';
import { useUICounter } from '~/common/stores/store-ui';


function StatusCard(props: { icon: React.JSX.Element, hasIssue: boolean, text: string, button?: React.JSX.Element }) {
  return (
    <Card sx={{ width: '100%' }}>
      <CardContent sx={{ flexDirection: 'row' }}>
        <ListItemDecorator>
          {props.icon}
        </ListItemDecorator>
        <Typography level='title-md' color={props.hasIssue ? 'warning' : undefined} sx={{ flexGrow: 1 }}>
          {props.text}
          {props.button}
        </Typography>
        <ListItemDecorator>
          {props.hasIssue ? <WarningRoundedIcon color='warning' /> : <CheckRoundedIcon color='success' />}
        </ListItemDecorator>
      </CardContent>
    </Card>
  );
}


export function CallWizard(props: { strict?: boolean, conversationId: string | null, children: React.ReactNode }) {

  // state
  const [chatEmptyOverride, setChatEmptyOverride] = React.useState(false);
  const [recognitionOverride, setRecognitionOverride] = React.useState(false);

  // external state
  const recognition = useCapabilityBrowserSpeechRecognition();
  const speexGlobalEngine = useSpeexGlobalEngine();
  const chatIsEmpty = useChatStore(state => {
    if (!props.conversationId)
      return false;
    const conversation = state.conversations.find(conversation => conversation.id === props.conversationId);
    return !(conversation?.messages?.length);
  });
  const { novel, touch } = useUICounter('call-wizard');

  // derived state
  const outOfTheBlue = !props.conversationId;
  const overriddenEmptyChat = outOfTheBlue || chatEmptyOverride || !chatIsEmpty;
  const overriddenRecognition = recognitionOverride || recognition.mayWork;
  const synthesisShallWork = !!speexGlobalEngine;
  const allGood = overriddenEmptyChat && overriddenRecognition && synthesisShallWork;
  const fatalGood = overriddenRecognition && synthesisShallWork;


  const handleOverrideChatEmpty = React.useCallback(() => setChatEmptyOverride(true), []);

  const handleOverrideRecognition = React.useCallback(() => setRecognitionOverride(true), []);

  const handleConfigureVoice = React.useCallback(() => optimaOpenPreferences('voice'), []);

  const handleFinishButton = React.useCallback(() => {
    if (!allGood)
      return navigateBack();
    touch();
  }, [allGood, touch]);


  if (!novel && fatalGood)
    return props.children;


  return <>

    <Box sx={{ flexGrow: 0.5 }} />

    <Typography level='title-lg' sx={{ fontSize: '3rem', fontWeight: 'sm', textAlign: 'center' }}>
      欢迎使用<br />
      <Box component='span' sx={{ animation: `${animationColorRainbow} 15s linear infinite` }}>
        首次通话
      </Box>
    </Typography>

    <Box sx={{ flexGrow: 0.5 }} />

    <Typography level='body-lg'>
      {/*Before you receive your first call, */}
      让我们为您完成设置。
    </Typography>

    {/* Chat Empty status */}
    {!outOfTheBlue && <StatusCard
      icon={<ChatIcon />}
      hasIssue={!overriddenEmptyChat}
      text={overriddenEmptyChat ? '太棒了！您的对话中有消息。' : '对话列表为空。当呼叫者拥有上下文背景时，通话效果更好。'}
      button={overriddenEmptyChat ? undefined : (
        <Button variant='outlined' onClick={handleOverrideChatEmpty} sx={{ mx: 1 }}>
          忽略
        </Button>
      )}
    />}

    {/* Add the speech to text feature status */}
    <StatusCard
      icon={<MicIcon />}
      text={
        ((overriddenRecognition && !recognition.warnings.length) ? '语音识别应该可以正常使用了。' : '语音识别可能存在问题。')
        + (recognition.isApiAvailable ? '' : ' 您的浏览器不支持语音识别 API。')
        + (recognition.isDeviceNotSupported ? ' 您的设备不支持此功能。' : '')
        + (recognition.warnings.length ? ' ⚠️ ' + recognition.warnings.join(' · ') : '')
      }
      button={overriddenRecognition ? undefined : (
        <Button variant='outlined' onClick={handleOverrideRecognition} sx={{ mx: 1 }}>
          忽略
        </Button>
      )}
      hasIssue={!overriddenRecognition}
    />

    {/* Text to Speech status */}
    <StatusCard
      icon={<PhVoice />}
      text={
        (synthesisShallWork ? '语音合成已就绪。' : '语音合成可能存在问题。')
        // + (synthesis.isConfiguredServerSide ? '' : (synthesis.isConfiguredClientSide ? '' : ' 请在设置中添加您的 API 密钥。'))
      }
      button={synthesisShallWork ? undefined : (
        <Button variant='outlined' onClick={handleConfigureVoice} sx={{ mx: 1 }}>
          配置
        </Button>
      )}
      hasIssue={!synthesisShallWork}
    />

    {/*<Typography>*/}
    {/*  1. To start a call, click the "Accept" button when you receive an incoming call.*/}
    {/*  2. If your mic is enabled, you'll see a "Push to Talk" button. Press and hold it to speak, then release it to stop speaking.*/}
    {/*  3. If your mic is disabled, you can still type your messages in the chat and the assistant will respond.*/}
    {/*  4. During the call, you can control the voice synthesis settings from the menu in the top right corner.*/}
    {/*  5. To end the call, click the "Hang up" button.*/}
    {/*</Typography>*/}

    <Box sx={{ flexGrow: 2 }} />

    {/* bottom: text & button */}
    <Box sx={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', width: '100%', gap: 2, px: 0.5 }}>

      <Typography level='body-lg'>
        {allGood ? '准备就绪，开始呼叫' : '请在开始通话前解决上述问题'}
      </Typography>

      <IconButton
        size='lg'
        variant='solid' color={allGood ? 'success' : 'danger'}
        onClick={handleFinishButton}
        sx={{
          borderRadius: '50px',
          mr: 0.5,
          // animation: `${cssRainbowBackgroundKeyframes} 15s linear infinite`,
          // boxShadow: allGood ? 'md' : 'none',
        }}
      >
        {allGood ? <ArrowForwardRoundedIcon sx={{ fontSize: '1.5em' }} /> : <CloseRoundedIcon sx={{ fontSize: '1.5em' }} />}
      </IconButton>
    </Box>

    <Box sx={{ flexGrow: 2 }} />

  </>;
}