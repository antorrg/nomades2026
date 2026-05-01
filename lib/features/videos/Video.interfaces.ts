
export interface IVideo {
  id: string,
  type: VideoType,
  url: string,
  title: string,
  text: string,
  enabled: boolean
}
enum VideoType {
 facebook = 'facebook',
 instagram = 'instagram',
 youtube = 'youtube'
}