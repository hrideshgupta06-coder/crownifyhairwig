import Image from "next/image";
import type { ImageData } from "@/data/types";

interface Props {
  image: ImageData;
  className?: string;
  draggable?: boolean;
}

export function Photo({ image, className, draggable }: Props) {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      className={className}
      draggable={draggable}
    />
  );
}
