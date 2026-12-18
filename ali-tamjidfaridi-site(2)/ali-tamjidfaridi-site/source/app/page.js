import { readStore } from "../lib/store";
import HomeClient from "../components/HomeClient";

// Content comes from the JSON store (edited via /admin), so the page
// must re-render on every request instead of being statically cached.
export const dynamic = "force-dynamic";

export default function Home() {
  const { profile, channels, essays } = readStore();
  return (
    <HomeClient profile={profile} channels={channels} essays={essays} />
  );
}
