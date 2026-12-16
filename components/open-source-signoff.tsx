import { TextLink } from "@/components/brief-link";
import { siteConfig } from "@/lib/site-config";
import { LOCATION, OPEN_SOURCE_PATH, PRINCIPAL_NAME, SITE_NAME } from "@/lib/site";

export function OpenSourceSignoff() {
  if (siteConfig.consultingEnabled) {
    return (
      <>
        <p className="mt-12 max-w-xl text-base leading-relaxed text-body">
          {SITE_NAME} is a founder-led software consultancy in Birmingham, Alabama, working with clients nationwide and remote.
        </p>
        <div className="mt-2 flex flex-col items-start">
          <TextLink href={OPEN_SOURCE_PATH}>Open source</TextLink>
          <TextLink href="/about">About the practice</TextLink>
        </div>
      </>
    );
  }

  return (
    <>
      <p className="mt-12 max-w-xl text-base leading-relaxed text-body">
        {SITE_NAME} is the open source work of {PRINCIPAL_NAME} in {LOCATION}.
      </p>
      <div className="mt-2 flex flex-col items-start">
        <TextLink href={OPEN_SOURCE_PATH}>Open source</TextLink>
        <TextLink href="/about">About</TextLink>
      </div>
    </>
  );
}
