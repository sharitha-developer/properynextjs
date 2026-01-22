export type PropertyFormData = {
  type: 
    | "Apartment"
    | "Condo"
    | "House"
    | "CabinOrCottage"
    | "Room"
    | "Studio"
    | "Other";

  name: string;
  description?: string;

  location: {
    street?: string;
    city: string;
    state: string;
    zipcode?: string;
  };

  beds: number;
  baths: number;
  square_feet: number;

  amenities: string[]; // checkbox values

  rates: {
    weekly?: number;
    monthly?: number;
    nightly?: number;
  };

  seller_info: {
    name?: string;
    email: string;
    phone?: string;
  };

  images: File[]; // from <input type="file" multiple />
};
