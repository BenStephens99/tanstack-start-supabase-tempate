import { Center, Text } from "@mantine/core";
import { createFileRoute } from "@tanstack/react-router";
import { useGetUser } from "~/hooks/auth";

export const Route = createFileRoute("/_authed/")({
  component: Home,
});

function Home() {
  const user = useGetUser();

  return (
    <Center>
      <Text>Hello {user.data?.email}</Text>
    </Center>
  );
}
