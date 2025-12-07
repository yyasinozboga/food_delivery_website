import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ICart, ICartData } from "../types";
import api from "./axios";

const cartService = {
  create: (body: ICartData) => api.post<ICart>("carts", body),
  get: (restaurant_id: string) => api.get<ICart>(`carts/${restaurant_id}`),
  remove: (body: ICartData) =>
    api.patch<ICart | { message: string }>(`carts/${body.restaurant_id}`, {
      product_id: body.product_id,
    }),
  getByUserId: () => api.get<ICart[]>("carts"),
};

export const useAddProductToCart = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["carts"],
    mutationFn: cartService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["carts"] });
    },
  });
};

export const useGetCartByRestaurantId = (restaurant_id: string) => {
  const { isPending, error, data } = useQuery({
    queryKey: ["carts", restaurant_id],
    queryFn: () => cartService.get(restaurant_id!),
  });

  return { isPending, error, cart: data };
};

export const useRemoveProductFromCart = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["carts"],
    mutationFn: cartService.remove,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["carts"] });
    },
  });
};

export const useGetCartsByUserId = () => {
  const { isPending, error, data } = useQuery({
    queryKey: ["carts"],
    queryFn: () => cartService.getByUserId(),
  });

  return { isPending, error, carts: data };
};
