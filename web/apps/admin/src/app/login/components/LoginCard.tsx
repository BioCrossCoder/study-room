"use client";

import { Button, Card } from "@heroui/react";
import { authClient } from "@/infra/auth-client";
import { ImageOff } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const PROVIDERS = [
  {
    id: "github",
    label: "Continue with GitHub",
    icon: "https://github.githubassets.com/favicons/favicon.svg",
    iconClassName: "dark:invert size-4",
  },
  {
    id: "google",
    label: "Continue with Google",
    icon: "https://developers.google.com/identity/images/g-logo.png",
    iconClassName: "size-4",
  },
] as const;

export function LoginCard() {
  const [pending, setPending] = useState<string | null>(null);
  const [brokenIcons, setBrokenIcons] = useState<Record<string, boolean>>({});

  const signIn = async (provider: (typeof PROVIDERS)[number]["id"]) => {
    setPending(provider);
    await authClient.signIn.social({ provider, callbackURL: "/" });
  };

  return (
    <Card>
      <Card.Header>
        <Card.Title className="text-lg">Sign in</Card.Title>
      </Card.Header>
      <Card.Content className="gap-3">
        {PROVIDERS.map((provider) => (
          <Button
            key={provider.id}
            variant="outline"
            isPending={pending === provider.id}
            isDisabled={pending !== null}
            className="h-9 w-full md:h-9"
            onPress={() => signIn(provider.id)}
          >
            {brokenIcons[provider.id] ? (
              <ImageOff className="text-muted size-4" />
            ) : (
              <Image
                src={provider.icon}
                alt=""
                width={16}
                height={16}
                className={provider.iconClassName}
                onError={() =>
                  setBrokenIcons((prev) => ({ ...prev, [provider.id]: true }))
                }
              />
            )}
            {provider.label}
          </Button>
        ))}
      </Card.Content>
    </Card>
  );
}
