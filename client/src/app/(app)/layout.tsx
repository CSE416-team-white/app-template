export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      {/* Add navbar, sidebar, etc. here */}
      <main className="p-8">{children}</main>
    </div>
  );
}
