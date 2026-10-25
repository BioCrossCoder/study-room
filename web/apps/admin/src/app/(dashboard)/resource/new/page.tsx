import { requireSession } from "@/infra/auth";
import { use } from "react";
import { ResourceCreateForm } from "./components/ResourceCreateForm";

export default function ResourceNewPage() {
  use(requireSession());
  return <ResourceCreateForm />;
}
