import { NextRequest, NextResponse } from 'next/server';

function extractVideoId(url: string): string | null {
  const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([\w-]{11})/;
  const match = url.match(regex);
  return match ? match[1] : null;
}

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json();
    
    if (!url) {
      return NextResponse.json({ error: '请提供 YouTube 视频 URL' }, { status: 400 });
    }
    
    const videoId = extractVideoId(url);
    if (!videoId) {
      return NextResponse.json({ error: '无效的 YouTube 视频 URL' }, { status: 400 });
    }
    
    console.log('Fetching transcript for video ID:', videoId);
    
    // 直接使用 fetch API 调用 YouTube Transcript API
    const response = await fetch(`https://youtube-transcript-api.herokuapp.com/api/v1/transcript/${videoId}`);
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('API Error:', { status: response.status, data: errorData });
      return NextResponse.json({ error: '无法获取字幕，视频可能没有字幕或 API 请求失败' }, { status: 500 });
    }
    
    const transcript = await response.json();
    console.log('Transcript fetched successfully, length:', transcript.length);
    
    return NextResponse.json({ transcript });
  } catch (error) {
    console.error('Error fetching transcript:', error);
    
    // 更详细的错误处理
    if (error instanceof Error) {
      console.error('Error message:', error.message);
      console.error('Error stack:', error.stack);
    }
    
    return NextResponse.json({ error: '无法获取字幕，视频可能没有字幕或 API 请求失败' }, { status: 500 });
  }
}