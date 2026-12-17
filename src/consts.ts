import { withBase } from "@/utils/url";

export const SITE_TITLE = "株式会社プレースホルダー";
export const SITE_DESCRIPTION = "株式会社プレースホルダーのホームページです。";

type LinkKey = "home" | "services" | "works" | "about" | "news" | "contact";

type LinkType = {
  href: string;
  label: string;
};

export const links: Record<LinkKey, LinkType> = {
  home: { href: withBase("/"), label: "ホーム" },
  services: { href: withBase("/services/"), label: "サービス" },
  works: { href: withBase("/works/"), label: "実績" },
  about: { href: withBase("/about/"), label: "会社概要" },
  news: { href: withBase("/news/"), label: "お知らせ" },
  contact: { href: withBase("/contact/"), label: "お問い合わせ" },
};

type RouteKey = "services" | "works" | "worksTags" | "news";

type RouteType = (slug: string) => string;

export const routes: Record<RouteKey, RouteType> = {
  services: (slug: string) => withBase(`/services/${slug}/`),
  works: (slug: string) => withBase(`/works/${slug}/`),
  worksTags: (slug: string) => withBase(`/works/tags/${slug}/`),
  news: (slug: string) => withBase(`/news/${slug}/`),
};

/**
 * Icons adapted from https://heroicons.com/outline
 */
export const iconPaths = {
  "arrow-prev": "M15 3L9 12L15 21",
  "arrow-next": "M9 3L15 12L9 21",
  "arrow-prev-small": "M14 6L10 12L14 18",
  "arrow-next-small": "M10 6L14 12L10 18",
  "paper-airplane":
    "M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5",
  envelope:
    "M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75",
  moon: "M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z",
  sun: "M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z",
};
