export interface TagDef {
  id: string;
  name: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  content: string;
  tags: string[];
  status: 'Draft' | 'Published';
  views: number;
  createdAt: string;
  author: string;
  summary: string;
  coverImage?: string;
}

export const KEYS = {
  ARTICLES: 'th07_articles',
  TAGS: 'th07_tags'
};

export function loadLS<T>(key: string, defaultVal: T): T {
  const data = localStorage.getItem(key);
  if (data) {
    try {
      return JSON.parse(data);
    } catch (e) {
      return defaultVal;
    }
  }
  return defaultVal;
}

export function saveLS(key: string, data: any) {
  localStorage.setItem(key, JSON.stringify(data));
}
