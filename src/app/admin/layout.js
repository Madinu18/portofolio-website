import AdminNav from "./AdminNav";

export const metadata = {
  title: "Admin | Portfolio CMS",
};

export default function AdminLayout({ children }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[var(--bg)] text-[var(--body)]">
      <div className="relative mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <AdminNav />
        <div className="mt-6 sm:mt-8">{children}</div>
      </div>
    </div>
  );
}
