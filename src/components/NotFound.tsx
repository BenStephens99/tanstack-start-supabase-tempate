import { Button, Group, Stack, Text } from "@mantine/core";
import { Link } from "@tanstack/react-router";

export function NotFound({ children }: { children?: React.ReactNode }) {
  return (
    <Stack gap="xs" p="md">
      <Text c="gray.6">
        {children || <Text>The page you are looking for does not exist.</Text>}
      </Text>
      <Group gap="xs" wrap="nowrap">
        <Button onClick={() => window.history.back()}>Go back</Button>
        <Link to="/">Start Over</Link>
      </Group>
    </Stack>
  );
}
