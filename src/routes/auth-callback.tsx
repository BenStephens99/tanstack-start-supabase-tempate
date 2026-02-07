import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { handleGoogleCallback } from "~/serverFunctions";
import { Stack, Text, Loader, Alert, Button } from "@mantine/core";
import { IconAlertCircle, IconCheck } from "@tabler/icons-react";
import { useGetUser } from "~/hooks/auth";

export const Route = createFileRoute("/auth-callback")({
  component: AuthCallback,
});

function AuthCallback() {
  const user = useGetUser();
  const navigate = useNavigate();
  const [status, setStatus] = useState<"loading" | "success" | "error">(
    "loading"
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const handleCallback = useServerFn(handleGoogleCallback);

  useEffect(() => {
    const handleAuth = async () => {
      const urlParams = new URLSearchParams(window.location.search);
      const code = urlParams.get("code");
      const error = urlParams.get("error");
      const errorDescription = urlParams.get("error_description");

      if (error) {
        setStatus("error");
        setErrorMessage(
          errorDescription || "Authentication was denied or failed."
        );
        return;
      }

      if (!code) {
        setStatus("error");
        setErrorMessage("Missing authorization code.");
        return;
      }

      if (user.data) {
        navigate({ to: "/" });
        return;
      }

      try {
        const result = await handleCallback({ data: { code } });

        if (result?.error) {
          setTimeout(() => {
            setStatus("error");
            setErrorMessage(result.message);
          }, 1000);

          return;
        }

        setStatus("success");
        navigate({ to: "/" });
      } catch (err) {
        setStatus("error");
        setErrorMessage(
          err instanceof Error
            ? err.message
            : "Failed to complete authentication."
        );
        console.error(err);
      }
    };

    handleAuth();
  }, [navigate, handleCallback]);

  return (
    <Stack
      align="center"
      justify="center"
      style={{ minHeight: "50vh" }}
      gap="md"
    >
      {status === "loading" && (
        <>
          <Loader size="lg" />
          <Text>Completing sign in...</Text>
        </>
      )}
      {status === "error" && (
        <>
          <IconAlertCircle size={48} color="red" />
          <Alert color="red" title="Sign in failed">
            {errorMessage || "An error occurred during authentication."}
            <Button onClick={() => navigate({ to: "/login" })}>Retry</Button>
          </Alert>
        </>
      )}
    </Stack>
  );
}
