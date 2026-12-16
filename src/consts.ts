import { withBase } from "@/utils/url";

export const SITE_TITLE = "株式会社プレースホルダー";
export const SITE_DESCRIPTION = "株式会社プレースホルダーのホームページです。";

export const NAV_LINKS: { href: string; label: string }[] = [
  { href: withBase("/"), label: "ホーム" },
  { href: withBase("/services/"), label: "サービス" },
  { href: withBase("/works/"), label: "実績" },
  { href: withBase("/about/"), label: "会社概要" },
  { href: withBase("/news/"), label: "お知らせ" },
  { href: withBase("/contact/"), label: "お問い合わせ" },
];
