import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  ILocationData,
  ILoginData,
  ILoginResponse,
  IPartnerData,
  IPartnerLoginData,
  IRegisterData,
  IUser,
  IUserData,
} from "../types";
import api from "./axios";
import { useNavigate } from "react-router";

export const authService = {
  login: (body: ILoginData) => api.post<ILoginResponse>("auth/login", body),
  register: (body: IRegisterData) => api.post("auth/register", body),
  getProfile: () => api.get<IUser>("auth/profile"),
  setLocation: (body: ILocationData) => api.patch<IUser>("auth/location", body),
  updateUser: (body: IUserData) => api.patch<IUser>("auth/account", body),
  removeUser: () => api.delete<{ message: string }>("auth/account"),
  createPartner: (body: IPartnerData) => api.post("auth/partner", body),
  loginPartner: (body: IPartnerLoginData) =>
    api.post<IUser>("auth/partner/login", body),
  logout: () => api.post("auth/logout"),
};

export const useLogin = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["login"],
    mutationFn: authService.login,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      queryClient.invalidateQueries({ queryKey: ["carts"] });
      navigate("/");
    },
  });
};

export const usePartnerLogin = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["partner"],
    mutationFn: authService.loginPartner,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      navigate("/partner");
    },
  });
};

export const useRegister = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["register"],
    mutationFn: authService.register,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      navigate("/");
    },
  });
};

export const useProfile = () => {
  const { isPending, error, data } = useQuery({
    queryKey: ["profile"],
    queryFn: authService.getProfile,
  });

  return { isPending, error, user: data };
};

export const useSetLocation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["profile"],
    mutationFn: authService.setLocation,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
  });
};

export const useUpdateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["profile"],
    mutationFn: authService.updateUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
  });
};

export const useRemoveUser = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["profile"],
    mutationFn: authService.removeUser,
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: ["profile"] });
      navigate("/");
    },
  });
};

export const useCreatePartner = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationKey: ["partner"],
    mutationFn: authService.createPartner,
    onSuccess: () => {
      navigate("/partner");
    },
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["profile"],
    mutationFn: authService.logout,
    onSuccess() {
      queryClient.setQueryData(["profile"], null);

      queryClient.removeQueries({
        queryKey: ["profile"],
        exact: false, // tüm profile alt anahtarlarını kapsar
      });

      queryClient.setQueryData(["carts"], null);

      queryClient.removeQueries({
        queryKey: ["carts"],
        exact: false, // tüm profile alt anahtarlarını kapsar
      });
    },
  });
};
