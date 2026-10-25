import { requireSession } from "@/infra/auth";
import { use } from "react";
import { LibraryCreateForm } from "./components/LibraryCreateForm";

export default function LibraryNewPage() {
  use(requireSession());
  return <LibraryCreateForm />;
}
