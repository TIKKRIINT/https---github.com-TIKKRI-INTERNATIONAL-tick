'use client';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { SidebarTrigger } from "./ui/sidebar"
import Image from "next/image"
import { Search, ChevronDown } from "lucide-react"
import { Button } from "./ui/button";
import { useAuth } from "@/firebase";
import { useRouter } from "next/navigation";
import { useUser } from "@/firebase/provider";

export function Header() {
  const auth = useAuth();
  const { user } = useUser();
  const router = useRouter();

  const handleLogout = () => {
    auth.signOut();
    router.push('/login');
  }
  return (
    <header className="flex h-14 items-center gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
        <SidebarTrigger className="md:hidden"/>
        <div className="w-full flex-1 flex items-center gap-4">
          <Button variant="outline">
            All Territories <ChevronDown className="ml-2 h-4 w-4" />
          </Button>
          <Button variant="outline">
            All Deals <ChevronDown className="ml-2 h-4 w-4" />
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Button>
            Create Deal
          </Button>
          <Button variant="outline">
            Actions <ChevronDown className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </header>
  )
}
