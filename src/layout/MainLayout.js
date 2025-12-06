import Head from "next/head";

export default function MainLayout({ children }) {
  return (
    <>
      <Head>
        <title>Sample Next.js App</title>
      </Head>
      <div className="min-h-screen flex flex-col dark:bg-slate-900/80">
        <header className="border-b border-slate-800 backdrop-blur">
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
            <span className="font-semibold tracking-tight">
              <span className="text-indigo-400">next</span>-sample
            </span>
            <span className="text-xs text-slate-400">Pages Router · Tailwind v3</span>
          </div>
        </header>

        <main className="flex-1 px-4">{children}</main>

        <footer className="border-t border-slate-800">
          <div className="max-w-5xl mx-auto px-4 py-3 text-xs text-slate-500 flex justify-between">
            <span>Sample structure demo</span>
            <span>src/pages • src/components • src/context • etc.</span>
          </div>
        </footer>
      </div>
    </>
  );
}
