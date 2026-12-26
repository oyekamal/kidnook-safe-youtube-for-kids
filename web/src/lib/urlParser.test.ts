import { describe, expect, it } from 'vitest'
import { findLinks, parseYouTubeLink } from './urlParser'

const ID = 'dQw4w9WgXcQ'
const UC = 'UCX6OQ3DkcsbYNE6H8uQQuVA'

describe('parseYouTubeLink', () => {
  it.each([
    [`https://www.youtube.com/watch?v=${ID}`],
    [`youtube.com/watch?v=${ID}&t=42s&si=abc`],
    [`https://m.youtube.com/watch?v=${ID}`],
    [`https://music.youtube.com/watch?v=${ID}`],
    [`https://youtu.be/${ID}?si=xyz`],
    [`https://www.youtube.com/embed/${ID}`],
    [`https://www.youtube-nocookie.com/embed/${ID}`],
    [`https://www.youtube.com/live/${ID}`],
    [ID],
  ])('video: %s', (input) => {
    expect(parseYouTubeLink(input)).toMatchObject({ type: 'video', id: ID, isShortLink: false })
  })

  it.each([[`https://www.youtube.com/shorts/${ID}`], [`https://m.youtube.com/shorts/${ID}?feature=share`]])(
    'short: %s',
    (input) => {
      expect(parseYouTubeLink(input)).toMatchObject({ type: 'video', id: ID, isShortLink: true })
    },
  )

  it('keeps the playlist when a watch link carries one', () => {
    expect(parseYouTubeLink(`https://www.youtube.com/watch?v=${ID}&list=PLabc123`)).toMatchObject({
      type: 'video',
      playlistId: 'PLabc123',
    })
  })

  it('drops mixes and personal lists', () => {
    expect(parseYouTubeLink(`https://www.youtube.com/watch?v=${ID}&list=RDabc`)).toMatchObject({ type: 'video', playlistId: undefined })
    expect(parseYouTubeLink('https://www.youtube.com/playlist?list=WL').type).toBe('invalid')
    expect(parseYouTubeLink('https://www.youtube.com/playlist?list=LL').type).toBe('invalid')
  })

  it('playlist', () => {
    expect(parseYouTubeLink('https://www.youtube.com/playlist?list=PLabc_123-x')).toEqual({ type: 'playlist', id: 'PLabc_123-x' })
  })

  it('channels', () => {
    expect(parseYouTubeLink('https://www.youtube.com/@SesameStreet')).toEqual({ type: 'channel', by: 'handle', value: 'SesameStreet', shortsTab: false })
    expect(parseYouTubeLink('youtube.com/@SesameStreet/shorts')).toMatchObject({ type: 'channel', shortsTab: true })
    expect(parseYouTubeLink(`https://www.youtube.com/channel/${UC}`)).toEqual({ type: 'channel', by: 'id', value: UC, shortsTab: false })
    expect(parseYouTubeLink('https://www.youtube.com/c/NatGeoKids')).toMatchObject({ type: 'channel', by: 'custom', value: 'NatGeoKids' })
    expect(parseYouTubeLink('https://www.youtube.com/user/somebody')).toMatchObject({ type: 'channel', by: 'user' })
  })

  it.each([[''], ['   '], ['hello world'], ['https://example.com/watch?v=dQw4w9WgXcQ'], ['https://www.youtube.com/'], ['https://www.youtube.com/watch?v=short'], ['https://youtu.be/']])(
    'invalid: %j',
    (input) => {
      expect(parseYouTubeLink(input).type).toBe('invalid')
    },
  )

  it('never throws on odd input', () => {
    for (const s of ['http://', '%%%', 'ftp://youtube.com', '\u0000', 'a'.repeat(5000), 'https://youtube.com/watch?v=%E0%A4%A']) {
      expect(() => parseYouTubeLink(s)).not.toThrow()
    }
  })
})

describe('findLinks', () => {
  it('finds the link in a message shared from the YouTube app', () => {
    expect(findLinks('Watch "Sharks" on YouTube\nhttps://youtu.be/dQw4w9WgXcQ?si=abc')).toEqual([{ type: 'video', id: 'dQw4w9WgXcQ', isShortLink: false, playlistId: undefined }])
  })
  it('takes several links once each and ignores ordinary words', () => {
    expect(findLinks('information https://youtu.be/dQw4w9WgXcQ, https://www.youtube.com/watch?v=dQw4w9WgXcQ https://youtube.com/shorts/u5QHXd4up2Y').map((l) => l.type === 'video' && l.id)).toEqual(['dQw4w9WgXcQ', 'u5QHXd4up2Y'])
  })
  it('accepts a bare id on its own', () => expect(findLinks(' dQw4w9WgXcQ ')).toHaveLength(1))
  it('finds nothing in other text', () => expect(findLinks('https://example.com hello')).toEqual([]))
})
