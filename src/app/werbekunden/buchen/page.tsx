import { PagePlaceholder } from "@/components/PagePlaceholder";
import { pages } from "@/content/pages";
import { toMetadata } from "@/lib/metadata";

export const metadata = toMetadata(pages.booking);

export default function BookingPage() {
  return <PagePlaceholder heading={pages.booking.heading} intro={pages.booking.intro} />;
}
