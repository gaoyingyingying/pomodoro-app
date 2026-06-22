interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <main className="min-h-screen bg-gradient-to-br from-tomato-50 via-white to-orange-50 px-4 py-10 text-slate-900">
      <section className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-xl items-center justify-center">
        <div className="w-full rounded-3xl border border-white/80 bg-white/90 p-8 shadow-2xl shadow-tomato-100 backdrop-blur sm:p-10">
          {children}
        </div>
      </section>
    </main>
  );
}
