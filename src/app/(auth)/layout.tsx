/**
 * Auth layout - minimal chrome for login/register pages.
 * No sidebar, no nav - just centered content.
 */

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {children}
    </div>
  );
}
