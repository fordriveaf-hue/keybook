import rss from "@astrojs/rss";
import posts from "../../content/answers/*.md";

export function get() {
  return rss({
    title: "کلیدبوک",
    description: "بانک پاسخ‌نامه کتاب‌های زبان و مدرسه",
    site: "https://keybook.ir",
    items: posts.map(p => ({
      title: p.frontmatter.title,
      link: p.url,
      description: p.frontmatter.excerpt
    }))
  });
}