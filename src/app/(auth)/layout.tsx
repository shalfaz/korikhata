import { ReactNode } from "react";
import Image from "next/image";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-white lg:flex-row">
      <section className="relative hidden min-h-screen w-1/2 flex-col items-center justify-center border-r border-slate-200 bg-[#F8FAFC] px-12 text-center lg:flex">
        <div className="flex flex-col items-center">
          <Image
            src="/logo/Korikhata_logo.png"
            alt="KoriKhata"
            width={300}
            height={76}
            priority
            className="mb-5 h-auto w-48 object-contain"
          />
          <h1 className="max-w-lg text-3xl font-bold tracking-tight text-[#0F2544]">
            Clear daily accounts,{" "}
            <span className="text-[#10B981]">zero complexity.</span>
          </h1>
        </div>
        <p className="absolute bottom-8 text-xs text-slate-400">
          © 2026 KoriKhata
        </p>
      </section>

      <main className="flex flex-1 flex-col items-center justify-center gap-0 px-6 py-6 sm:px-10 sm:py-10 lg:min-h-screen lg:gap-8 lg:px-12">
        <Image
          src="/logo/Korikhata_logo.png"
          alt="KoriKhata"
          width={220}
          height={56}
          priority
          className="mb-6 h-auto w-36 object-contain lg:hidden"
        />
        <div className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
