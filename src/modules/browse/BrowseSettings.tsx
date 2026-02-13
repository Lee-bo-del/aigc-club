import * as React from 'react';
import { useShallow } from 'zustand/react/shallow';

import { Checkbox, FormControl, FormHelperText, FormLabel, Option, Select, Typography } from '@mui/joy';

import { AlreadySet } from '~/common/components/AlreadySet';
import { ExternalLink } from '~/common/components/ExternalLink';
import { FormInputKey } from '~/common/components/forms/FormInputKey';
import { FormLabelStart } from '~/common/components/forms/FormLabelStart';
import { platformAwareKeystrokes } from '~/common/components/KeyStroke';

import { useBrowseCapability, useBrowseStore } from './store-module-browsing';


const _styleHelperText = {
  fontSize: 'xs',
} as const;


export function BrowseSettings() {

  // external state
  const { mayWork, isServerConfig, isClientValid, inComposer, inReact, inPersonas } = useBrowseCapability();
  const {
    wssEndpoint, setWssEndpoint,
    pageTransform, setPageTransform,
    setEnableComposerAttach, setEnableReactTool, setEnablePersonaTool,
  } = useBrowseStore(useShallow(state => ({
    wssEndpoint: state.wssEndpoint,
    pageTransform: state.pageTransform,
    setPageTransform: state.setPageTransform,
    setWssEndpoint: state.setWssEndpoint,
    setEnableComposerAttach: state.setEnableComposerAttach,
    setEnableReactTool: state.setEnableReactTool,
    setEnablePersonaTool: state.setEnablePersonaTool,
  })));

  const handlePageTransformChange = (_event: any, value: typeof pageTransform | null) => value && setPageTransform(value);


  return <>

    <Typography level='body-sm'>
      下载并处理网页以进行分析。<ExternalLink href='https://big-agi.com/docs/config-feature-browse'>了解更多</ExternalLink>。
    </Typography>

    <FormInputKey
      autoCompleteId='browse-wss' label='Puppeteer Wss' noKey
      value={wssEndpoint} onChange={setWssEndpoint}
      rightLabel={<AlreadySet required={!isServerConfig} />}
      required={!isServerConfig} isError={!isClientValid && !isServerConfig}
      placeholder='wss://...'
    />


    <FormControl orientation='horizontal' sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
      <FormLabelStart title='加载网页(含图片)' description={pageTransform === 'text' ? '转换为纯文本' : pageTransform === 'markdown' ? '转换为 Markdown' : '保留 HTML (较重)'} />
      <Select
        variant='outlined'
        value={pageTransform} onChange={handlePageTransformChange}
        slotProps={{
          root: { sx: { minWidth: '140px' } },
          indicator: { sx: { opacity: 0.5 } },
          button: { sx: { whiteSpace: 'inherit' } },
        }}
      >
        <Option value='text'>纯文本 (默认)</Option>
        <Option value='markdown'>Markdown</Option>
        <Option value='html'>HTML</Option>
      </Select>
    </FormControl>


    <FormLabel>启用网页加载于:</FormLabel>

    <FormControl disabled={!mayWork}>
      <Checkbox size='sm' label='附件' checked={inComposer} onChange={(event) => setEnableComposerAttach(event.target.checked)} />
      <FormHelperText sx={_styleHelperText}>{platformAwareKeystrokes('粘贴 URL 时加载并作为附件')}</FormHelperText>
    </FormControl>

    <FormControl disabled={!mayWork}>
      <Checkbox size='sm' label='ReAct' checked={inReact} onChange={(event) => setEnableReactTool(event.target.checked)} />
      <FormHelperText sx={_styleHelperText}>在 ReAct 中启用 loadURL()</FormHelperText>
    </FormControl>

    <FormControl disabled>
      <Checkbox size='sm' label='Personas 浏览工具' checked={false} onChange={(event) => setEnablePersonaTool(event.target.checked)} />
      <FormHelperText sx={_styleHelperText}>将在未来版本中可用</FormHelperText>
      {/*<FormHelperText sx={_styleHelperText}>Enable loading URLs by Personas</FormHelperText>*/}
    </FormControl>

  </>;
}