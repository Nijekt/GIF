export interface IGif {
  id: string;
  title: string;
  url: string;
  images: {
    original: IImageInfo;
    fixed_height: IImageInfo;
    downsized_medium: IImageInfo;
  };
  username: string;
  import_datetime: string;
  rating: string;
  user?: IUser;
}

export interface IImageInfo {
  url: string;
  width: string;
  height: string;
  size?: string;
}

export interface IUser {
  avatar_url: string;
  banner_image: string;
  banner_url: string;
  profile_url: string;
  username: string;
  display_name: string;
  description: string;
  instagram_url: string;
  website_url: string;
  is_verified: false;
}
