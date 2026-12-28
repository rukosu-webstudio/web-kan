export interface IProductCard {
  active?: boolean;
  category?: string[];
  color?: string;
  /** Discount percentage (0-99). Empty or 0 means no discount. */
  discount?: number | null;
  featured?: boolean;
  gallery?: string[];
  img?: string;
  imgHover?: string;
  name: string;
  price: number;
  size?: string[];
  slug: string;
  tag?: string;
}

export interface IProduct {
  active?: boolean;
  category: string;
  color?: string;

  description?: string;
  /** Discount percentage (0-99). Empty or 0 means no discount. */
  discount?: number | null;

  featured?: boolean;

  gallery?: string[];
  img?: string;
  imgHover?: string;

  moreDetails?: {
    title: string;
    description: string;
  }[];
  name: string;
  price: number;
  size: string[];
  slug: string;

  tag?: string;
}

export interface IHistory {
  content: string;
}

export interface ICovers {
  contact?: string;
  history?: string;
  home?: string;
  men?: string;
  shop?: string;
  women?: string;
}

export interface IGalleryItem {
  image?: string;
  videoUrl?: string;
}

export interface IGallery {
  images: IGalleryItem[];
}

export interface IHero {
  badge?: string;
  content?: string;
  isPromo: boolean;
  title: string;
}
