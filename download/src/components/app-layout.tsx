'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Banknote, Home, Users, PlusCircle } from 'lucide-react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
  SidebarSeparator,
  SidebarGroup,
  SidebarGroupLabel,
} from '@/components/ui/sidebar';
import { getFranchisees, type Franchisee } from '@/lib/data';

function FranchiseeList() {
  const pathname = usePathname();
  const [franchisees, setFranchisees] = React.useState<Franchisee[]>([]);

  React.useEffect(() => {
    getFranchisees().then(setFranchisees);
  }, []);

  return (
    <>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton href="/" asChild isActive={pathname === '/'}>
            <Link href="/">
              <Home />
              Dashboard
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
      
      <SidebarSeparator />

      <SidebarGroup>
        <SidebarGroupLabel>Franchisees</SidebarGroupLabel>
        <SidebarMenu>
          {franchisees.map((franchisee) => (
            <SidebarMenuItem key={franchisee.id}>
              <SidebarMenuButton
                href={`/franchisees/${franchisee.id}`}
                asChild
                isActive={pathname.startsWith(`/franchisees/${franchisee.id}`)}
              >
                <Link href={`/franchisees/${franchisee.id}`}>
                  <Users />
                  {franchisee.name}
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroup>

      <SidebarSeparator />

       <SidebarGroup>
        <SidebarGroupLabel>Admin</SidebarGroupLabel>
        <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton
                    href="/admin/add-franchisee"
                    asChild
                    isActive={pathname === '/admin/add-franchisee'}
                >
                    <Link href="/admin/add-franchisee">
                        <PlusCircle />
                        Add Franchisee
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
       </SidebarGroup>
    </>
  );
}

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="p-4">
          <Link href="/" className="flex items-center gap-2">
            <Banknote className="size-6 text-primary" />
            <span className="font-bold text-lg">ATM Franchise Hub</span>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <FranchiseeList />
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
          <div className="md:hidden">
            <SidebarTrigger />
          </div>
          <div className="flex-1">
            <h1 className="text-lg font-semibold">Welcome to ATM Franchise Hub</h1>
          </div>
        </header>
        <main className="flex-1 p-4 md:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
