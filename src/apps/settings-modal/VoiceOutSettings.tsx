import { SpeexConfigureEngines } from '~/modules/speex/components/SpeexConfigureEngines';
import { useSpeexEngines, useSpeexTtsCharLimit } from '~/modules/speex/store-module-speex';

import { ChatAutoSpeakType, useChatAutoAI } from '../chat/store-app-chat';

import { FormChipControl } from '~/common/components/forms/FormChipControl';
import { FormRadioOption } from '~/common/components/forms/FormRadioControl';
import { FormSwitchControl } from '~/common/components/forms/FormSwitchControl';


const _autoSpeakOptions: FormRadioOption<ChatAutoSpeakType>[] = [
  { value: 'off', label: '关闭', description: '关闭' },
  { value: 'firstLine', label: '开头', description: '首段' },
  { value: 'all', label: '全文', description: '完整回复' },
] as const;


/**
 * Voice output settings - Auto-speak mode and TTS engine configuration
 */
export function VoiceOutSettings(props: { isMobile: boolean }) {

  // external state
  const { autoSpeak, setAutoSpeak } = useChatAutoAI();
  const { ttsCharLimit, setTtsCharLimit } = useSpeexTtsCharLimit();

  // external state - module
  const hasEngines = useSpeexEngines().length > 0;

  return <>

    {/* Auto-speak setting */}
    <FormChipControl
      title='朗读对话'
      size='md'
      // color='primary'
      tooltip={!hasEngines ? '无可用的语音引擎。请配置 TTS 服务或使用系统语音。' : undefined}
      disabled={!hasEngines}
      options={_autoSpeakOptions}
      value={autoSpeak}
      onChange={setAutoSpeak}
    />

    {/* TTS character limit toggle */}
    <FormSwitchControl
      title='朗读成本保护'
      description={ttsCharLimit !== null ? '最多约3分钟' : '无限制'}
      tooltip='限制发送给 TTS 提供商的文本量，以防止云服务产生意外费用。默认限制为 4096 个字符（约 3 分钟语音）。'
      checked={ttsCharLimit !== null}
      onChange={(checked) => setTtsCharLimit(checked ? 4096 : null)}
    />

    {/* Engine configuration */}
    <SpeexConfigureEngines isMobile={props.isMobile} />

  </>;
}
