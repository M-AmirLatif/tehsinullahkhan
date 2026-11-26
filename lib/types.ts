export interface ArticleWithCategory {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  contentHtml: string;
  contentSearch: string;
  coverImage: string | null;
  readingTimeMinutes: number;
  featured: boolean;
  status: string;
  needsReview: boolean;
  reviewNotes: string | null;
  publishedAt: Date;
  createdAt: Date;
  updatedAt: Date;
  seoTitle: string | null;
  seoDescription: string | null;
  category?: {
    id: string;
    slug: string;
    nameUr: string;
    description: string | null;
  } | null;
  tags?: {
    tag: {
      id: string;
      name: string;
    };
  }[];
}

export interface GalleryItemWithMedia {
  id: string;
  category: string;
  caption: string | null;
  sortOrder: number;
  visible: boolean;
  mediaAsset: {
    id: string;
    filename: string;
    url: string;
    alt: string | null;
    caption: string | null;
    kind: string;
    width: number | null;
    height: number | null;
  };
}
