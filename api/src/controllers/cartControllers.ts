import { Cart } from "../models/cartModel.js";
import catchAsync from "../utils/catchAsync.js";
import error from "../utils/error.js";

const c = catchAsync;
const e = error;

export const addProductToCart = c(async (req, res, next) => {
  //! I didn't validate restaurant_id because the current user can't add products from different restaurants

  const cart = await Cart.findOne({ user_id: req.userId });

  if (cart) {
    const i = cart.products.findIndex(
      (p) => p.product.toString() === req.body.product_id
    );

    if (i !== -1) {
      cart.products[i]!.quantity++;
    } else {
      cart.products.push({ product: req.body.product_id, quantity: 1 });
    }

    await cart.save();

    res.status(201).json(
      cart.populate({
        path: "products.product",
        select: "name image price",
      })
    );
  } else {
    const newCart = generateCart(req, res, next);

    res.status(201).json(newCart);
  }
});

const generateCart = c(async (req, res, next) => {
  const newCart = await Cart.create({
    user_id: req.userId,
    restaurant_id: req.body.restaurant_id,
    products: [{ product: req.body.product_id, quantity: 1 }],
  });

  if (!newCart) return next(e(404, "Cart could not be created"));

  return newCart.populate({
    path: "products.product",
    select: "name image price",
  });
});

export const getCartByUserId = c(async (req, res, next) => {
  const carts = await Cart.findOne({ user_id: req.userId }).populate(
    "products.product",
    "name image price restaurant_id"
  );

  if (!carts) return res.status(200).json({ products: [] });

  res.status(200).json([carts]);
});

export const getCartByUserIdAndRestaurantId = c(async (req, res, next) => {
  const cart = await Cart.findOne({
    user_id: req.userId,
    restaurant_id: req.params.restaurant_id,
  }).populate({
    path: "products.product",
    select: "name image price restaurant_id",
  });

  if (!cart) return res.status(200).json({ products: [] });

  res.status(200).json(cart);
});

export const removeProductFromCart = c(async (req, res, next) => {
  const cart = await Cart.findOne({
    user_id: req.userId,
    restaurant_id: req.params.restaurant_id,
  }).populate("products.product", "name image price restaurant_id");

  if (!cart) return next(e(404, "There is no exist cart"));

  // Get product index
  const i = cart.products.findIndex(
    ({ product }) => product.id.toString() === req.body.product_id
  );

  if (i === -1) return next(e(404, "Your product is not in your cart."));

  if (cart.products[i]!.quantity === 1) {
    // Remove product if quantity of current product is 1
    if (cart.products.length === 1) {
      await Cart.findByIdAndDelete(cart.id);

      return res.status(202).json({ message: "Cart successfuly removed" });
    } else {
      cart.products.splice(i, 1);
    }
  } else {
    cart.products[i]!.quantity--;
  }

  res.status(202).json(await cart.save());
});
