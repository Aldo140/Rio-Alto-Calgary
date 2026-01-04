
export interface Amenity {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface GalleryImage {
  id: number;
  url: string;
  caption: string;
  category: 'interior' | 'exterior' | 'amenity';
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}

export interface GroundingSource {
  title: string;
  uri: string;
}
