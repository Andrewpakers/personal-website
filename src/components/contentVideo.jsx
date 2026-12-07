'use client'
import YouTube from 'react-youtube';

// A video framed like an in-game TV broadcast, with a news-style lower third.
export default function ContentVideo({ videoID, videoProps, channel = 'Broadcast', text, videoClassName = "", className = "" }) {
    return (
        <figure className={'gta-panel flex flex-col ' + className}>
            <div className="relative aspect-video w-full bg-black">
                <YouTube
                    className="absolute inset-0"
                    iframeClassName={'h-full w-full ' + videoClassName}
                    videoId={videoID}
                    {...videoProps}
                />
            </div>
            <figcaption className="flex flex-1 items-stretch border-t-[5px] border-vc-ink">
                <span className="flex items-center bg-vc-blood px-3 font-ui text-sm font-bold uppercase tracking-[0.2em] text-white">
                    <span className="mr-2 h-2 w-2 animate-pulse rounded-full bg-white" />
                    On air
                </span>
                <div className="flex flex-1 flex-col justify-center bg-white px-4 py-2.5 text-vc-ink">
                    <span className="font-ui text-xs font-bold uppercase tracking-[0.25em] text-vc-magenta">{channel}</span>
                    <span className="text-[0.95rem] font-medium leading-snug">{text}</span>
                </div>
            </figcaption>
        </figure>
    );
}
