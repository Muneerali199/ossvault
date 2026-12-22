import type { Metadata } from "next";
import { BackendPage } from "@/components/BackendPage";

export const metadata: Metadata = {
  title: "Backend Roadmap — 7 Free Playlists from Zero to Production | OssVault",
  description:
    "Free backend developer roadmap: HTTP, DNS, auth and queues first principles, Node.js + Express + MongoDB, Java backend alternative, production clone with Kafka, Redis, Docker and Razorpay, system design and 50 interview concepts. 7 playlists, 6 phases, ₹0.",
};

export default function Page() {
  return <BackendPage />;
}
