import { JsonLd } from "@/components/JsonLd";
import { pages } from "@/content/pages";
import { site } from "@/content/site";
import { breadcrumbJsonLd } from "@/lib/jsonLd";
import { toMetadata } from "@/lib/metadata";
import { BookingTool } from "@/sections/booking/BookingTool";

export const metadata = toMetadata(pages.booking);

export default function BookingPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: site.name, path: pages.home.path },
          { name: pages.advertisers.title, path: pages.advertisers.path },
          { name: pages.booking.title, path: pages.booking.path },
        ])}
      />
      <BookingTool />
    </>
  );
}
