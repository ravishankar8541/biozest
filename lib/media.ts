// next/image only resizes our own files and Cloudinary uploads; a link pasted from
// anywhere else in the admin is shown as it is (pass this as <Image unoptimized>).
export const externalImage = (src: string) => !src.startsWith("/") && !src.startsWith("https://res.cloudinary.com/");

// Picture of a division's box: the one set in Admin → Home page → Product range, else the built-in one.
export const divisionImage = (range: object, slug: string) =>
  String((range as Record<string, unknown>)["image_" + slug] || `/divisions/${slug}.webp`);
