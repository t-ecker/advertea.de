import type { Metadata } from "next";
import type { PageContent } from "@/content/pages";

export function toMetadata(page: Pick<PageContent, "title" | "description">): Metadata {
  return {
    title: page.title,
    description: page.description,
  };
}
