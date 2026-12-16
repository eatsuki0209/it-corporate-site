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
