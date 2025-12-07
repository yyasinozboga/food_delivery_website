import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { IRestaurantData, IRestaurantResponse } from "../types";
import api from "./axios";

const restaurantService = {
  getAll: () => api.get<IRestaurantResponse[]>("restaurants"),
  getOne: () => api.get<IRestaurantResponse>("restaurants/partner"),
  update: (body: IRestaurantData) =>
    api.patch<IRestaurantResponse>("restaurants/partner", body),
  updateImage: (file: File) =>
    api.patch<IRestaurantResponse>(
      "restaurants/partner/image",
      {
        image: file,
      },
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    ),
  getById: (id: string) => api.get<IRestaurantResponse>(`restaurants/${id}`),
};

export const useGetRestaurant = () => {
  const { isPending, error, data } = useQuery({
    queryKey: ["restaurant"],
    queryFn: restaurantService.getOne,
  });

  return { isPending, error, restaurant: data };
};

export const useUpdateRestaurant = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["restaurant"],
    mutationFn: restaurantService.update,
    onSuccess: (data) => {
      queryClient.setQueryData(["restaurant"], data);
    },
  });
};

export const useGetRestaurants = () => {
  const { isPending, error, data } = useQuery({
    queryKey: ["restaurants"],
    queryFn: restaurantService.getAll,
  });

  return { isPending, error, restaurants: data };
};

export const useUpdateImage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["restaurant"],
    mutationFn: restaurantService.updateImage,
    onSuccess: (data) => {
      queryClient.setQueryData(["restaurant"], data);
    },
  });
};

export const useGetRestaurantById = (id: string) => {
  const { isPending, error, data } = useQuery({
    queryKey: ["restaurant", id],
    queryFn: () => restaurantService.getById(id),
  });

  return { isPending, error, restaurant: data?.data };
};
