import type { ImageMetadata } from 'astro';
import { siteConfig, type AuthorConfig, type AuthorLink } from '../site.config';

export interface Author {
  name: string;
  avatar?: ImageMetadata;
  bio: string;
  links: AuthorLink[];
}

/** `siteConfig.author` may be a plain name or an object; this gives both the same shape. */
const configured = siteConfig.author as string | AuthorConfig | undefined;

export const author: Author =
  typeof configured === 'string'
    ? { name: configured, bio: '', links: [] }
    : {
        name: configured?.name ?? '',
        avatar: configured?.avatar,
        bio: configured?.bio ?? '',
        links: configured?.links ?? [],
      };
