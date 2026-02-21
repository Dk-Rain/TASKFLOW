import data from './placeholder-images.json';

export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

const placeholderImagesMap: Record<string, ImagePlaceholder> = {};
for (const image of data.placeholderImages as ImagePlaceholder[]) {
  placeholderImagesMap[image.id] = image;
}

export const PlaceHolderImages = placeholderImagesMap;
