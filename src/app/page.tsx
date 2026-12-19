import { HomeVersionSwitch } from "@/components/HomeVersionSwitch";
import { HomeV1 } from "@/components/home/HomeV1";
import { HomeV2 } from "@/components/home/HomeV2";

export default function Home() {
  return <HomeVersionSwitch v1={<HomeV1 />} v2={<HomeV2 />} />;
}
