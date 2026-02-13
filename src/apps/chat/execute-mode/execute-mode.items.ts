import * as React from 'react';

import type { ColorPaletteProp } from '@mui/joy/styles/types';

import type { ChatExecuteMode } from './execute-mode.types';


interface ModeDescription {
  // menu data
  label: string;
  description: string | React.JSX.Element;
  canAttach?: true | 'requires-tti-edit';
  highlight?: boolean;
  shortcut?: string;
  hideOnDesktop?: boolean;
  requiresTTI?: boolean;
  // button data
  sendColor: ColorPaletteProp;
  sendText: string;
}


export const ExecuteModeItems: { [key in ChatExecuteMode]: ModeDescription } = {
  'generate-content': {
    label: '对话',
    description: '与 AI 角色对话',
    canAttach: true,
    sendColor: 'primary',
    sendText: '发送',
  },
  'beam-content': {
    label: 'Beam', // Best of, Auto-Prime, Top Pick, Select Best
    description: '组合多个模型', // Smarter: combine...
    shortcut: 'Ctrl + Enter',
    canAttach: true,
    hideOnDesktop: true,
    sendColor: 'primary',
    sendText: 'Beam',
  },
  'append-user': {
    label: '添加',
    description: '插入内容',
    shortcut: 'Alt + Enter',
    canAttach: true,
    sendColor: 'primary',
    sendText: '添加',
  },
  'generate-image': {
    label: '绘画',
    description: 'AI 图像生成',
    canAttach: 'requires-tti-edit',
    requiresTTI: true,
    sendColor: 'warning',
    sendText: '绘画',
  },
  'react-content': {
    label: '推理 + 行动', //  · α
    description: '分步骤回答问题',
    sendColor: 'success',
    sendText: 'ReAct',
  },
};
