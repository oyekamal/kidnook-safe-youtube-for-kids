import { ChannelAvatar } from '../ui/Avatar'
import { formatDuration, cleanTitle } from '../lib/format'
import { thumbUrl } from '../lib/youtube'
import { watchPath } from '../lib/router'
import type { Video } from '../lib/types'

export function VideoCard({ video, pid, compact = false }: { video: Video; pid: string; compact?: boolean }) {
  const dur = formatDuration(video.durationSec)
  const title = cleanTitle(video.title)
  return (
    <article className={compact ? 'vcard vcard-compact' : 'vcard'}>
      <a className="vcard-thumb" href={`#${watchPath(pid, video.id)}`} aria-label={title}>
        <img src={thumbUrl(video.id)} alt="" loading="lazy" />
        {dur && <span className="dur">{dur}</span>}
      </a>
      <div className="vcard-meta">
        {!compact && (
          <a href={`#/c/${pid}/channel/${encodeURIComponent(video.channelKey)}`} aria-label={`Channel ${video.channel}`} tabIndex={-1}>
            <ChannelAvatar name={video.channel} url={video.avatarUrl} size={36} />
          </a>
        )}
        <div className="vcard-text">
          <h3 className="vcard-title">
            <a href={`#${watchPath(pid, video.id)}`}>{title}</a>
          </h3>
          <a className="vcard-channel" href={`#/c/${pid}/channel/${encodeURIComponent(video.channelKey)}`}>
            {video.channel}
          </a>
        </div>
      </div>
    </article>
  )
}

export function ShortCard({ video, pid }: { video: Video; pid: string }) {
  const title = cleanTitle(video.title)
  return (
    <a className="scard" href={`#/c/${pid}/shorts/${video.id}`}>
      <span className="scard-thumb">
        <img src={thumbUrl(video.id)} alt="" loading="lazy" />
      </span>
      <span className="scard-title">{title}</span>
      <span className="scard-channel">{video.channel}</span>
    </a>
  )
}
