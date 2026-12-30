import Image, { type ImageProps } from "next/image";
import { flou } from "@/lib/images";

/** Une photo qui montre tout de suite un aperçu flou, puis la vraie image dès qu’elle arrive. */
export default function Photo(p: ImageProps & { src: string }) {
  const f = flou(p.src);
  // eslint-disable-next-line jsx-a11y/alt-text
  return <Image {...p} {...(f ? { placeholder: "blur" as const, blurDataURL: f } : {})} />;
}
