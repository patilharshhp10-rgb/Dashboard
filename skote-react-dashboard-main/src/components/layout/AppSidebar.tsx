import { 
  LayoutDashboard, 
  Calendar,
  MessageSquare,
  FileText,
  ShoppingCart,
  Mail,
  FileStack,
  ChevronDown,
  Bitcoin
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  useSidebar,
} from "@/components/ui/sidebar";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

const dashboards = [
  { title: "Default", url: "/" },
  { title: "Saas", url: "/saas" },
  { title: "Crypto", url: "/crypto" },
  { title: "Blog", url: "/blog" },
  { title: "Jobs", url: "/jobs" },
];

const menuItems = [
  { 
    title: "Calendar", 
    url: "/calendar", 
    icon: Calendar 
  },
  {
    title: "Chat",
    url: "/chat",
    icon: MessageSquare
  },
  {
    title: "File Manager",
    url: "/files",
    icon: FileText
  },
  {
    title: "Ecommerce",
    icon: ShoppingCart,
    subItems: [
      { title: "Products", url: "/ecommerce/products" },
      { title: "Orders", url: "/ecommerce/orders" },
      { title: "Customers", url: "/ecommerce/customers" },
    ]
  },
  {
    title: "Crypto",
    icon: Bitcoin,
    subItems: [
      { title: "Wallet", url: "/crypto/wallet" },
      { title: "Buy/Sell", url: "/crypto/trade" },
    ]
  },
  {
    title: "Email",
    icon: Mail,
    subItems: [
      { title: "Inbox", url: "/email/inbox" },
      { title: "Compose", url: "/email/compose" },
    ]
  },
  {
    title: "Invoices",
    icon: FileStack,
    subItems: [
      { title: "Invoice List", url: "/invoices" },
      { title: "Invoice Detail", url: "/invoices/detail" },
    ]
  },
];

export function AppSidebar() {
  const { open } = useSidebar();

  return (
    <Sidebar collapsible="icon">
      <SidebarContent>
        <div className="px-6 py-4">
          <div className={`flex items-center gap-2 ${!open && 'justify-center'}`}>
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-xs">
              SK
            </div>
            {open && (
              <h2 className="font-bold text-xl">SKOTE</h2>
            )}
          </div>
        </div>

        <SidebarGroup>
          <SidebarGroupLabel>MENU</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <Collapsible defaultOpen className="group/collapsible">
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton>
                      <LayoutDashboard className="h-4 w-4" />
                      <span>Dashboards</span>
                      <ChevronDown className="ml-auto h-4 w-4 transition-transform group-data-[state=open]/collapsible:rotate-180" />
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenuSub>
                      {dashboards.map((dashboard) => (
                        <SidebarMenuSubItem key={dashboard.url}>
                          <SidebarMenuSubButton asChild>
                            <NavLink to={dashboard.url} end>
                              {dashboard.title}
                            </NavLink>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
              </Collapsible>

              <SidebarGroupLabel className="mt-4">APPS</SidebarGroupLabel>

              {menuItems.map((item) => {
                if (item.subItems) {
                  return (
                    <Collapsible key={item.title} className="group/collapsible">
                      <SidebarMenuItem>
                        <CollapsibleTrigger asChild>
                          <SidebarMenuButton>
                            <item.icon className="h-4 w-4" />
                            <span>{item.title}</span>
                            <ChevronDown className="ml-auto h-4 w-4 transition-transform group-data-[state=open]/collapsible:rotate-180" />
                          </SidebarMenuButton>
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                          <SidebarMenuSub>
                            {item.subItems.map((subItem) => (
                              <SidebarMenuSubItem key={subItem.url}>
                                <SidebarMenuSubButton asChild>
                                  <NavLink to={subItem.url}>
                                    {subItem.title}
                                  </NavLink>
                                </SidebarMenuSubButton>
                              </SidebarMenuSubItem>
                            ))}
                          </SidebarMenuSub>
                        </CollapsibleContent>
                      </SidebarMenuItem>
                    </Collapsible>
                  );
                }

                return (
                  <SidebarMenuItem key={item.url}>
                    <SidebarMenuButton asChild>
                      <NavLink 
                        to={item.url} 
                        end
                        activeClassName="bg-sidebar-accent"
                      >
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

      </SidebarContent>
    </Sidebar>
  );
}
