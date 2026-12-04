import { KopiRutePOS } from "@/components/demos/kopi-rute/pos";
export const metadata = {
  title: "Kopi Rute — interactive POS demo",
  description:
    "Explore a clearly labeled coffee shop POS demonstration: orders, inventory, receipts and sales reporting.",
};
export default function Page() {
  return <KopiRutePOS />;
}
