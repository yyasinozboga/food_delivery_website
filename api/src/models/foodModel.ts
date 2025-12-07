import mongoose, { Model, Schema } from "mongoose";

export interface IFood {
  id?: string;
  name: string;
  image: string;
  price: number;
  ingredients: string;
  category: "burger" | "pizza" | "drink" | "dessert";
  restaurant_id: string;
}

const foodSchema = new Schema<IFood>(
  {
    name: {
      type: String,
      required: [true, "Food's name is required"],
    },

    image: {
      type: String,
      required: [true, "Food's image is required"],
    },

    price: {
      type: Number,
      required: [true, "Food's price is required"],
    },

    ingredients: {
      type: String,
      required: [true, "Food's ingredients are required"],
    },

    category: {
      type: String,
      enum: ["burger", "pizza", "drink", "dessert"],
      required: [true, "Food's category is required"],
    },

    restaurant_id: {
      type: String,
      required: [true, "Food's restaurant_id is required"],
    },
  },
  {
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

export const Food: Model<IFood> = mongoose.model<IFood>("Food", foodSchema);
