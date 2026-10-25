import { ROUTES, type NavItem } from "@/common/routes";
import { Card, Link } from "@heroui/react";

const MAX_DESCRIPTION_LENGTH = Math.max(
  ...ROUTES.map((item) => item.description.length),
);

export function RouteCard({ href, label, description, icon: Icon }: NavItem) {
  return (
    <Link href={href} className="no-underline block h-full w-full">
      <Card className="h-full">
        <Card.Header className="flex-row items-center gap-2">
          <Icon className="text-accent size-4 shrink-0" />
          <Card.Title>{label}</Card.Title>
        </Card.Header>
        <Card.Content>
          <Card.Description className="font-mono whitespace-break-spaces text-xs">
            {description.padEnd(MAX_DESCRIPTION_LENGTH, " ")}
          </Card.Description>
        </Card.Content>
      </Card>
    </Link>
  );
}
