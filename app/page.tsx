import { siteConfig } from "@/lib/site-config";
import { ConsultingHome } from "@/components/home/consulting-home";
import { ShowcaseHome } from "@/components/home/showcase-home";
import { pageMetadata } from "@/lib/metadata";
import { HOME_TITLE, SITE_DESCRIPTION } from "@/lib/site";

export const metadata = pageMetadata({
  title: HOME_TITLE,
  description: SITE_DESCRIPTION,
  path: "/",
  absolute: true,
  profile: !siteConfig.consultingEnabled,
});

export default function HomePage() {
  if (!siteConfig.consultingEnabled) return <ShowcaseHome />;
  return <ConsultingHome />;
}
