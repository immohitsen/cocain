import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="dark min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center p-6 text-center select-none font-sans">
      <div className="space-y-4 max-w-md mx-auto">
        <span className="font-mono text-xs text-[#FF4500] px-3 py-1 rounded-full bg-[#FF4500]/10 border border-[#FF4500]/25">
          404 • Not Found
        </span>
        <h1 className="font-serif text-5xl font-medium tracking-tight text-white">
          Page disappeared.
        </h1>
        <p className="text-sm text-neutral-400 font-light leading-relaxed">
          The portfolio or route you are looking for does not exist or has been moved.
        </p>
        <div className="pt-4">
          <Link href="/">
            <Button className="rounded-full bg-white hover:bg-neutral-100 text-black text-xs font-semibold px-6 py-2.5 gap-2 shadow-lg">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Home</span>
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
