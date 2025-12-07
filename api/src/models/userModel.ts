import mongoose, { Model, Schema } from "mongoose";
import bcrypt from "bcrypt";
import crypto from "crypto";

export interface IUser {
  id?: string;
  email: string;
  name: string;
  surname: string;
  password: string;
  passwordConfirm?: string | undefined;
  location?: {
    address: string;
    lat: number;
    lng: number;
    apartment?: string;
    flat?: string;
    floor?: string;
    company?: string;
  };
  phone?: {
    code: string;
    tel: string;
  };
  note?: string;
  role: "user" | "partner" | "admin";
  restaurant_id?: string;
  comparePassword(pass: string, hashedPass: string): Promise<boolean>;
}

const locationSchema = new Schema({
  address: String,
  lat: Number,
  lng: Number,
  apartment: String,
  flat: String,
  floor: String,
  company: String,
});

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
    },
    surname: {
      type: String,
      required: [true, "Surname is required"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: [true, "That email is already exist"],
    },
    password: {
      type: String,
      required: [
        function () {
          return this.role === "partner" ? false : true;
        },
        "Password is required",
      ],
    },
    passwordConfirm: {
      type: String,
      validate: {
        validator: function (val: string) {
          return this.password === val;
        },
        message: "Passwords don't match",
      },
    },
    location: locationSchema,
    phone: {
      code: String,
      tel: String,
    },
    note: String,
    role: {
      type: String,
      default: "user",
      enum: ["user", "partner", "admin"],
    },
    restaurant_id: String,
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      versionKey: false,
      transform: function (doc, ret: Record<string, any>) {
        ret.id = ret._id;
        delete ret._id;
        delete ret.password;
        return ret;
      },
    },
  }
);

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();

  this.password = await bcrypt.hash(this.password, 12);

  this.passwordConfirm = undefined;

  next();
});

userSchema.pre("save", function (next) {
  if (this.role !== "partner") return next();

  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+[]{}<>?";
  const randomBytes = crypto.randomBytes(16);
  const passwordArray = Array.from(
    randomBytes,
    (byte) => chars[byte % chars.length]
  );

  this.password = passwordArray.join("");

  next();
});

userSchema.methods.comparePassword = async function (
  pass: string,
  hashedPass: string
): Promise<boolean> {
  return await bcrypt.compare(pass, hashedPass);
};

const User: Model<IUser> = mongoose.model("User", userSchema);

export default User;
