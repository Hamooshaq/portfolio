import { ArchlinkApp } from "@/components/demos/archlink/ArchlinkApp";
import "./archlink.css";
export const metadata = {
  title: "Archlink interactive software demo — Mohammad",
  description:
    "Explore a customer and architect workspace with sample projects. No real payments or account required.",
};
export default function Demo() {
  return (
    <div className="archlink-demo">
      <ArchlinkApp />
    </div>
  );
}
