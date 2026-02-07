import { ActionIcon, Avatar, Group, Menu, Text } from "@mantine/core";
import { Link } from "@tanstack/react-router";
import { useGetUser } from "~/hooks/auth";
import { IconLogout } from "@tabler/icons-react";

export function Header() {
  const user = useGetUser();

  return (
    <Group w="100%" maw={"1200px"} mx="auto" p="xs" justify="space-between">
      <Text fw="bold" fz="lg" c="indigo.1">
        App Name
      </Text>
      <Menu>
        <Menu.Target>
          <ActionIcon
            size="lg"
            radius="xl"
            variant="white"
            disabled={!user.data}
          >
            <Avatar size="lg" radius="xl" />
          </ActionIcon>
        </Menu.Target>
        <Menu.Dropdown>
          <Menu.Item
            component={Link}
            to="/logout"
            leftSection={<IconLogout size={16} />}
          >
            <Text size="sm">Logout</Text>
          </Menu.Item>
        </Menu.Dropdown>
      </Menu>
    </Group>
  );
}
