import Image from "next/image";
import logo from "@/assets/logo.svg"; // sample asset

export default function Header() {
  return (
    <div className="flex items-center gap-3">
      <div className="relative w-10 h-10 rounded-2xl overflow-hidden border border-slate-700 bg-slate-800">
        <Image src={logo} alt="App Logo" fill className="p-1" />
      </div>
      <div>
        <p className="text-sm text-slate-400 uppercase tracking-[0.2em]">
          Sample App
        </p>
        <p className="text-sm text-slate-300">
          Clean folder structure with minimal code.
        </p>
      </div>
    </div>
  );
}
