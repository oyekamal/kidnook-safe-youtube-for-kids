import { useState } from 'react'
import { ChannelAvatar } from '../ui/Avatar'
import { ShortCard, VideoCard } from './Cards'
import { EmptyShelf } from './Home'
import type { Profile, Video } from '../lib/types'
import type { ChannelEntry } from './useLibrary'

export function Channel({ profile, channel, long, shorts }: { profile: Profile; channel?: ChannelEntry; long: Video[]; shorts: Video[] }) {
  const [tab, setTab] = useState<'videos' | 'shorts'>('videos')
  if (!channel) return <EmptyShelf pid={profile.id} title="That channel is not on your shelf" text="Go back home to see what you can watch." />
  const videos = long.filter((v) => v.channelKey === channel.key)
  const clips = shorts.filter((v) => v.channelKey === channel.key)
  return (
    <>
      <header className="chan-head">
        <ChannelAvatar name={channel.name} url={channel.avatarUrl} size={80} />
        <div>
          <h1>{channel.name}</h1>
          <p className="muted">
            {channel.handle ? `${channel.handle} · ` : ''}
            {videos.length} {videos.length === 1 ? 'video' : 'videos'}
            {clips.length > 0 ? ` · ${clips.length} ${clips.length === 1 ? 'Short' : 'Shorts'}` : ''}
          </p>
        </div>
      </header>
      {clips.length > 0 && videos.length > 0 && (
        <div className="tabs" role="tablist">
          <button role="tab" aria-selected={tab === 'videos'} className={tab === 'videos' ? 'tab-btn active' : 'tab-btn'} onClick={() => setTab('videos')}>
            Videos
          </button>
          <button role="tab" aria-selected={tab === 'shorts'} className={tab === 'shorts' ? 'tab-btn active' : 'tab-btn'} onClick={() => setTab('shorts')}>
            Shorts
          </button>
        </div>
      )}
      {(tab === 'videos' && videos.length > 0) || clips.length === 0 ? (
        <div className="grid">
          {videos.map((v) => (
            <VideoCard key={v.id} video={v} pid={profile.id} />
          ))}
        </div>
      ) : (
        <div className="shorts-grid">
          {clips.map((v) => (
            <ShortCard key={v.id} video={v} pid={profile.id} />
          ))}
        </div>
      )}
      <p className="chan-end">That is everything from this channel on your shelf.</p>
    </>
  )
}
