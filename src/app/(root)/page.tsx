import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function Home() {
  const cookieStore = await cookies();
  const userToken = cookieStore.get("auth_token")?.value;
  const userRole = cookieStore.get("user_role")?.value;

  if (userToken) {
    if (userRole === "MASTER_ADMIN") {
      redirect("/dashboard/admin");
    } else if (userRole === "SELLER") {
      const onboardingCompleted = cookieStore.get("onboarding_completed")?.value === "true";
      if (onboardingCompleted) {
        redirect("/dashboard/seller");
      } else {
        redirect("/onboarding");
      }
    } else {
      redirect("/dashboard/customer");
    }
  }

  // If not logged in, redirect to login page (which now defaults to admin role!)
  redirect("/login");
}
