import * as React from 'react';

import type { SxProps } from '@mui/joy/styles/types';
import { Box, Button, Card, IconButton, Input, Typography } from '@mui/joy';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import YouTubeIcon from '@mui/icons-material/YouTube';

import { extractYoutubeVideoIDFromURL } from '~/modules/youtube/youtube.utils';
import { useYouTubeTranscript, YTVideoTranscript } from '~/modules/youtube/useYouTubeTranscript';

import { GoodTooltip } from '~/common/components/GoodTooltip';
import { InlineError } from '~/common/components/InlineError';

import type { SimplePersonaProvenance } from '../store-app-personas';


// configuration
const TEMP_DISABLE_YOUTUBE_TRANSCRIPT = true;


function YouTubeDisabledCard() {
  return (
    <Card
      variant='soft'
      color='primary'
      invertedColors
      sx={{
        p: 3,
        textAlign: 'center',
        border: '1px solid',
        borderColor: 'primary.solidBg',
      }}
    >
      <Typography level='title-sm' sx={{ mb: 1 }}>
        暂时禁用
      </Typography>
      <Typography level='body-sm' sx={{ mb: 2 }}>
        由于 API 变更，目前无法抓取 YouTube 字幕。
      </Typography>
      <Typography level='body-xs' color='neutral'>
        请手动下载字幕并使用 &quot;从文本导入&quot; 选项。
      </Typography>
    </Card>
  );
}


function YouTubeVideoTranscriptCard(props: { transcript: YTVideoTranscript, onClose: () => void, sx?: SxProps }) {
  const { transcript } = props;
  return (
    <Card
      variant='soft'
      sx={{
        border: '1px dashed',
        borderColor: 'neutral.solidBg',
        p: 1,
        ...props.sx,
      }}
    >
      <Box sx={{ position: 'relative' }}>
        {!!transcript.thumbnailUrl && (
          <picture style={{ lineHeight: 0 }}>
            <img
              src={transcript.thumbnailUrl}
              alt='YouTube Video Thumbnail'
              height={80}
              style={{ float: 'left', marginRight: 8 }}
            />
          </picture>
        )}

        {/*<Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>*/}
        <Typography level='title-sm'>
          {transcript?.title}
        </Typography>
        <Typography level='body-xs' sx={{ mt: 0.75 }}>
          {transcript?.transcript.slice(0, 280)}...
        </Typography>
        {/*</Box>*/}

        <IconButton
          size='sm'
          onClick={props.onClose}
          sx={{
            position: 'absolute', top: -8, right: -8,
            borderRadius: 'md',
          }}>
          <CloseRoundedIcon />
        </IconButton>
      </Box>
    </Card>
  );
}


export function FromYouTube(props: {
  isTransforming: boolean;
  onCreate: (text: string, provenance: SimplePersonaProvenance) => void;
}) {

  // state
  const [videoURL, setVideoURL] = React.useState('');
  const [videoID, setVideoID] = React.useState<string | null>(null);

  // external state

  const { onCreate } = props;
  const onNewTranscript = React.useCallback((transcript: YTVideoTranscript) => {
    // setVideoID(null); // reset the video ID, to cycle the refetch
    onCreate(
      transcript.transcript,
      {
        type: 'youtube',
        url: videoURL,
        title: transcript.title,
        thumbnailUrl: transcript.thumbnailUrl,
      },
    );
  }, [onCreate, videoURL]);

  const {
    transcript,
    isFetching, isError, error,
  } = useYouTubeTranscript(videoID, onNewTranscript);


  const handleVideoURLChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVideoID(null);
    setVideoURL(e.target.value);
  };

  const handleCreateFromTranscript = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // stop the form submit

    const videoId = extractYoutubeVideoIDFromURL(videoURL) || null;
    if (!videoId)
      setVideoURL('Invalid');

    // kick-start the transcript fetch
    setVideoID(videoId);
  };

  if (TEMP_DISABLE_YOUTUBE_TRANSCRIPT)
    return <>
      <Typography level='title-md' startDecorator={<YouTubeIcon sx={{ color: '#f00' }} />} sx={{ mb: 3 }}>
        YouTube -&gt; Persona
      </Typography>
      <YouTubeDisabledCard />
    </>;

  return <>

    <Typography level='title-md' startDecorator={<YouTubeIcon sx={{ color: '#f00' }} />} sx={{ mb: 3 }}>
      YouTube -&gt; Persona
    </Typography>

    <form onSubmit={handleCreateFromTranscript}>
      <Input
        required
        type='url'
        fullWidth
        disabled={isFetching || props.isTransforming}
        variant='outlined'
        placeholder='YouTube 视频链接'
        value={videoURL}
        onChange={handleVideoURLChange}
        sx={{ mb: 1.5, backgroundColor: 'background.popup' }}
      />

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Button
          type='submit' variant='solid'
          disabled={isFetching || props.isTransforming || !videoURL}
          loading={isFetching}
          sx={{ minWidth: 140 }}
        >
          创建
        </Button>

        <GoodTooltip title='这个示例来自著名的 Fireship YouTube 频道，该频道以幽默诙谐的方式讲解技术概念。'>
          <Button variant='outlined' color='neutral' onClick={() => setVideoURL('https://www.youtube.com/watch?v=M_wZpSEvOkc')}>
            示例
          </Button>
        </GoodTooltip>
      </Box>
    </form>

    {isError && (
      <InlineError error={error} sx={{ mt: 3 }} />
    )}

    {!!transcript && !!videoID && (
      <YouTubeVideoTranscriptCard transcript={transcript} onClose={() => setVideoID(null)} sx={{ mt: 3 }} />
    )}

  </>;
}