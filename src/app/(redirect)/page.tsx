import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { defaultLocale, isLocale, localeCookie } from "@/lib/types";

/**
 * Root URL goes to the visitor's remembered language
 * (cookie set by the language switch), defaulting to Persian.
 */
export default async function RootPage() {
  const remembered = (await cookies()).get(localeCookie)?.value ?? "";
  redirect(`/${isLocale(remembered) ? remembered : defaultLocale}`);
}
