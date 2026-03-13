export interface Reel {
  id: number;
  video_url: string;
  thumbnail_url: string;
  caption: string;
  views: number;
}

export interface CreateReelDto {
  video_url: string;
  thumbnail_url: string;
  caption: string;
}

