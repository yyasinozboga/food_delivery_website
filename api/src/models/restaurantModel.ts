import mongoose, { Model, Schema } from "mongoose";

export interface IRestaurant {
  id?: string;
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
}

const restaurantSchema = new Schema<IRestaurant>(
  {
    id: { type: String },
    restaurant_name: {
      type: String,
      required: [true, "Restaurant name is required"],
      unique: [true, "That name was already exist"],
      max: [30, "Restaurant name must be less than 30 characters"],
    },
    image: {
      type: String,
    },
    rating: {
      type: Number,
      min: [1, "Rating must be more than 1"],
      max: [5, "Rating must be less than 5"],
    },
    review_count: {
      type: Number,
    },
    min_order_price: {
      type: Number,
    },
    free_delivery: { type: Boolean },
    about: {
      working_hours: [
        {
          day: { type: String },
          hours: { type: String },
        },
      ],
      location: {
        address: { type: String },
        image: { type: String },
        lat: { type: Number },
        lng: { type: Number },
      },
      restaurant_info: {
        kep_address: String,
        mersis_no: String,
      },
      seller_trade_name: String,
      payment_methods: String,
      delivery_fee: String,
      min_order_price: String,
    },
  },
  {
    timestamps: true,
    toObject: { virtuals: true },
    toJSON: {
      virtuals: true,
      versionKey: false,
      transform: function (doc, ret: Record<string, any>) {
        ret.id = ret._id;
        delete ret._id;
        return ret;
      },
    },
  }
);

restaurantSchema.virtual("foods", {
  ref: "Food",
  localField: "_id",
  foreignField: "restaurant_id",
});

const Restaurant: Model<IRestaurant> = mongoose.model(
  "Restaurant",
  restaurantSchema
);

export default Restaurant;
