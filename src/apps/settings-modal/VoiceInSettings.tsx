import * as React from 'react';

import { FormControl } from '@mui/joy';

import { useChatMicTimeoutMs } from '../chat/store-app-chat';

import type { FormRadioOption } from '~/common/components/forms/FormRadioControl';
import { FormChipControl } from '~/common/components/forms/FormChipControl';
import { FormLabelStart } from '~/common/components/forms/FormLabelStart';
import { LanguageSelect } from '~/common/components/LanguageSelect';


const _minTimeouts: ReadonlyArray<FormRadioOption<string>> = [
  { value: '600', label: '0.6s', description: '适合快速对话' },
  { value: '2000', label: '2s', description: '标准' },
  { value: '5000', label: '5s', description: '从容' },
  { value: '15000', label: '15s', description: '思考' },
] as const;


export function VoiceInSettings(props: { isMobile: boolean }) {

  // external state
  const [chatTimeoutMs, setChatTimeoutMs] = useChatMicTimeoutMs();

  // derived - converts from string keys to numbers and vice versa
  const chatTimeoutValue: string = '' + chatTimeoutMs;
  const setChatTimeoutValue = React.useCallback((value: string) => {
    value && setChatTimeoutMs(parseInt(value));
  }, [setChatTimeoutMs]);

  return <>

    <FormControl orientation='horizontal' sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
      <FormLabelStart
        title='语言'
        description='麦克风与语音'
        // tooltip='For Microphone input and Voice output. Microphone support varies by browser (iPhone/Safari lacks speech input).'
      />
      <LanguageSelect />
    </FormControl>

    {!props.isMobile && (
      <FormChipControl
        title='超时设置'
        // color='primary'
        options={_minTimeouts}
        value={chatTimeoutValue}
        onChange={setChatTimeoutValue}
      />
    )}

  </>;
}
