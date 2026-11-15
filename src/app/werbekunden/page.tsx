import { Button } from "@/components/ui/Button";
import { ArrowIcon } from "@/components/ui/Icons";
import { PageHeader } from "@/components/ui/PageHeader";
import { advertisers } from "@/content/advertisers";
import { pages } from "@/content/pages";
import { toMetadata } from "@/lib/metadata";
import { Figures } from "@/sections/advertisers/Figures";
import { Formats } from "@/sections/advertisers/Formats";
import { Model } from "@/sections/advertisers/Model";
import { AdvertisersFaq, Closing, Process } from "@/sections/advertisers/Process";
import { Reach } from "@/sections/advertisers/Reach";

export const metadata = toMetadata(pages.advertisers);

const { header } = advertisers;

export default function AdvertisersPage() {
  return (
    <>
      <PageHeader heading={header.heading} lead={header.lead}>
        <Button href={header.cta.href}>
          {header.cta.label}
          <ArrowIcon />
        </Button>
      </PageHeader>
      <Figures />
      <Model />
      <Formats />
      <Reach />
      <Process />
      <AdvertisersFaq />
      <Closing />
    </>
  );
}
