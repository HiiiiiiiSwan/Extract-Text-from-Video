interface TranscriptItem {
  text: string;
  start: number;
  duration: number;
}

interface SubtitleDisplayProps {
  transcript: TranscriptItem[];
}

const formatTime = (seconds: number): string => {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  
  return [
    hrs > 0 ? hrs.toString().padStart(2, '0') : '',
    mins.toString().padStart(2, '0'),
    secs.toString().padStart(2, '0')
  ].filter(Boolean).join(':');
};

export default function SubtitleDisplay({ transcript }: SubtitleDisplayProps) {
  return (
    <div className="bg-secondary border border-border rounded-lg p-6 max-h-[600px] overflow-y-auto">
      <h2 className="text-xl font-semibold mb-4">字幕内容</h2>
      <div className="space-y-4">
        {transcript.map((item, index) => (
          <div key={index} className="border-b border-border pb-3 last:border-0 last:pb-0">
            <div className="text-mutedForeground text-sm mb-1">
              {formatTime(item.start)} - {formatTime(item.start + item.duration)}
            </div>
            <div>{item.text}</div>
          </div>
        ))}
      </div>
    </div>
  );
}