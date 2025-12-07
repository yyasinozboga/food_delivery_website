export interface ILoginData {
  email: string;
  password: string;
}

export interface IUser {
  id: string;
  name: string;
  surname: string;
  email: string;
  role: "user" | "partner";
  location?: {
    address: string;
    lat: number;
    lng: number;
    apartment?: string;
    company?: string;
    flat?: string;
    floor?: string;
  };
  phone?: {
    code: string;
    tel: string;
  };
  note?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ILoginResponse {
  message: string;
  access_token: string;
  user: {
    username: string;
    name: string;
    surname: string;
    email: string;
    createdAt: string;
    updatedAt: string;
    id: string;
  };
}

export interface IRegisterData {
  username: string;
  name: string;
  surname: string;
  email: string;
  password: string;
  passwordConfirm: string;
}

export interface ILocationData {
  lat: number;
  lng: number;
  address: string;
}

export interface IPartnerData {
  restaurant_name: string;
  partner_name: string;
  partner_surname: string;
  business_email: string;
  phone_number: string;
}

export interface IPartnerLoginData {
  business_email: string;
  password: string;
}

export interface IRestaurantResponse {
  id: string;
  restaurant_name: string;
  image?: string;
  rating?: number;
  review_count?: number;
  min_order_price?: number;
  free_delivery?: boolean;
  about?: {
    working_hours?: { day: string; hours: string }[];
    location?: {
      address: string;
      image: string;
      lat: number;
      lng: number;
    };
    restaurant_info?: {
      kep_address: string;
      mersis_no: string;
    };
    seller_trade_name?: string;
    payment_methods?: string;
    delivery_fee?: string;
    min_order_price?: string;
  };
  foods: IFood[];
}

export type IRestaurantData = Partial<Omit<IRestaurantResponse, "id">>;

export interface IUserData {
  name?: string;
  surname?: string;
  location?: {
    address: string;
    lat: number;
    lng: number;
    apartment: string;
    company: string;
    flat: string;
    floor: string;
  };
  phone?: {
    code: string;
    tel: string;
  };
  note?: string;
}

export interface IFoodData {
  name: string;
  image: File | string;
  price: number;
  category: string;
  ingredients: string;
}

export interface IFood extends IFoodData {
  id: string;
  restaurant_id: string;
}

export interface ICartData {
  product_id: string;
  restaurant_id?: string;
}

export interface ICart {
  id?: string;
  user_id: string;
  restaurant_id: string;
  products: {
    product: {
      id: string;
      name: string;
      price: number;
      image: string;
      restaurant_id: string;
    };
    quantity: number;
  }[];
}
