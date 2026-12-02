import AdminNav from "./AdminNav";

export const metadata = {
  title: "Admin | Portfolio CMS",
};

export default function AdminLayout({ children }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#080b09] text-[#ADB7BE]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_0%,rgba(27,253,156,0.09),transparent_35%),radial-gradient(circle_at_90%_10%,rgba(96,165,250,0.06),transparent_30%)]"
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <AdminNav />
        <div className="mt-6 sm:mt-8">{children}</div>
      </div>
    </div>
  );
}
