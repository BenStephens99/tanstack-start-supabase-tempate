import { useInvalidateMutation } from "./useInvalidateMutation";
import { useServerFn } from "@tanstack/react-start";
import { createPost, deletePost, getPosts } from "~/serverFunctions";
import { QueryCacheKeys } from "~/QueryCacheKeys";
import { useGetUser } from "./auth";
import { useQuery } from "@tanstack/react-query";

export function useGetPosts() {
  const { data: user } = useGetUser();

  return useQuery({
    queryKey: QueryCacheKeys.posts(),
    queryFn: useServerFn(getPosts),
    enabled: !!user,
  });
}

export function useCreatePost() {
  return useInvalidateMutation({
    mutationFn: useServerFn(createPost),
    queryKey: QueryCacheKeys.posts(),
  });
}

export function useDeletePost() {
  return useInvalidateMutation({
    mutationFn: useServerFn(deletePost),
    queryKey: QueryCacheKeys.posts(),
  });
}
