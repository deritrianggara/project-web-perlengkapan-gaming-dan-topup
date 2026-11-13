
import RoleGuard from "@/components/RoleGuard";

export default function SellerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RoleGuard role="seller">
      {children}
    </RoleGuard>
  );
}
