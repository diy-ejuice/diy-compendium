export interface Vendor {
  code: string;
  name: string;
  url?: string | null;
  country?: string | null;
}

export interface Flavor {
  vendorCode: string;
  flavorName: string;
  atfAverage?: string | null;
  note?: string | null;
}

export interface FlavorList {
  code: string;
  name: string;
  author: string;
  description?: string | null;
  dateAdded: string;
  flavors: Flavor[];
}

export interface Review {
  author: string;
  markdown: string;
  title: string;
  url: string;
  vendor: Pick<Vendor, 'code' | 'name'>;
}
