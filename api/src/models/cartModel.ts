import mongoose, { Schema } from "mongoose";

export interface ICart {
  id?: string;
  user_id: string;
  restaurant_id: string;
  products: {
    product: mongoose.Types.ObjectId;
    quantity: number;
  }[];
}

const productSchema = new Schema<ICart["products"][0]>(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Food",
      required: true,
    },
    quantity: { type: Number, required: true },
  },
  { _id: false }
);

const cartSchema = new Schema<ICart>(
  {
    user_id: { type: String, required: true },
    restaurant_id: { type: String, required: true },
    products: { type: [productSchema] },
  },
  {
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

export const Cart = mongoose.model<ICart>("Cart", cartSchema);
