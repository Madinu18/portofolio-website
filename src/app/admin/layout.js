export const metadata = {
  title: "Admin | Portfolio CMS",
};

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#191A19] text-[#ADB7BE]">
      <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        {children}
      </div>
    </div>
  );
}
