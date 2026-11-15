import { pages } from "@/content/pages";
import { toMetadata } from "@/lib/metadata";
import { BookingTool } from "@/sections/booking/BookingTool";

export const metadata = toMetadata(pages.booking);

export default function BookingPage() {
  return <BookingTool />;
}
