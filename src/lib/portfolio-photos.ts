import hikingPhoto from "@/assets/hiking.webp.asset.json";
import kbtuPhoto from "@/assets/kbtu.webp.asset.json";
import readingPhoto from "@/assets/reading-bookstore.webp.asset.json";
import volunteeringPhoto from "@/assets/volunteering.webp.asset.json";

// Student-supplied photographs, optimized as WebP and served through Lovable Assets.
// Publishing permission for the photographer and recognizable people should be confirmed.
export const portfolioPhotos: Record<
  "intro" | "reading" | "hiking" | "volunteering",
  string | null
> = {
  intro: kbtuPhoto.url,
  reading: readingPhoto.url,
  hiking: hikingPhoto.url,
  volunteering: volunteeringPhoto.url,
};
