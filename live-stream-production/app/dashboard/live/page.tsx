import { redirect } from "next/navigation";

/** Creator live management enters the protected production broadcast room. */
export default function CreatorLiveManagementPage() {
  redirect("/studio/broadcast");
}
