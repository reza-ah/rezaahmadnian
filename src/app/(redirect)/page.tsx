import { redirect } from "next/navigation";

/** Root URL goes to the Persian homepage (default locale). */
export default function RootPage() {
  redirect("/fa");
}
