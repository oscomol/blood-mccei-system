import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
    SidebarRail,
    useSidebar,
} from "@/Components/ui/sidebar";
import {
    ChevronRight,
    LogOut,
    LayoutDashboard,
    UsersRound,
    HeartHandshake,
    Settings,
    BarChart3,
    ScrollText
} from "lucide-react";
import { Link, usePage } from "@inertiajs/react";
import { cn } from "@/lib/utils";

const navMain = [
    {
        title: "Dashboard",
        url: "dashboard",
        link: "dashboard",
        icon: LayoutDashboard,
    },
    {
        title: "Donor Management",
        url: "donor-management",
        link: "donors",
        icon: HeartHandshake,
    },
    {
        title: "Analytics and Reports",
        url: "analytics",
        link: "analytics",
        icon: BarChart3,
    },
    {
        title: "User Management",
        url: "user-management",
        link: "users",
        icon: UsersRound,
        adminOnly: true,
    },
    { title: "Audit Logs", url: "audit-logs", link: "audit-logs", icon: ScrollText, adminOnly: true },
    { title: "Settings", url: "settings", link: "settings", icon: Settings },
];

function AppSidebar({ title }) {
    const { state } = useSidebar();
    const collapsed = state === "collapsed";
    const { props } = usePage();

    const user = props?.auth?.user;
    const isAdmin = user?.role === "admin";
    const visibleNav = navMain.filter((item) => !item.adminOnly || isAdmin);

    const name = user?.name || "Dr. Maria Santos";
    const role = user?.role
        ? user.role.charAt(0).toUpperCase() + user.role.slice(1)
        : "MCCEI Admin";
    const initials = name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0])
        .join("")
        .toUpperCase();

    return (
        <Sidebar collapsible="icon" className="border-r border-white/10">
            {/* Header */}
            <SidebarHeader className="pt-4 pb-0">
                <div className="flex items-center gap-3">
                    <img
                        src="/images/app_logo.png"
                        alt="Logo"
                        className="h-14 w-auto"
                    />
                    {/* <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-red-600 text-base font-bold text-white shadow-lg">
                        MC
                    </div> */}
                    {!collapsed && (
                        <div className="leading-tight">
                            <p className="text-lg font-bold text-white">
                                Handugo
                            </p>
                            <p className="text-xs text-sky-300">
                                Bloodletting Drive of MCCEI
                            </p>
                        </div>
                    )}
                </div>

                {/* {!collapsed && (
          <div className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-indigo-500/30 px-3 py-1 text-xs font-semibold text-white">
            <span className="size-1.5 rounded-full bg-sky-300" />
            {role}
          </div>
        )} */}

                <div className="mt-1 mb-3 border-b border-white/10" />
            </SidebarHeader>

            {/* Nav */}
            <SidebarContent className="px-3 py-3 group-data-[collapsible=icon]:px-2">
                <SidebarGroup className="p-0">
                    <SidebarMenu className="gap-1">
                        {visibleNav.map((item) => {
                            const active = title === item.title;
                            const exists = route().has(item.url);
                            const Comp = exists ? Link : "a";

                            return (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton
                                        asChild
                                        tooltip={item.title}
                                        // className={cn(
                                        //   "h-11 rounded-xl px-3 text-[15px] font-semibold text-slate-200 transition-colors hover:bg-white/10 hover:text-white [&>svg]:size-5",
                                        //   active && "bg-blue-600 text-white shadow-md hover:bg-blue-600 hover:text-white"
                                        // )}
                                        className={cn(
                                            "h-11 rounded-xl px-3 text-[15px] font-semibold text-slate-200 transition-colors hover:bg-white/10 hover:text-white [&>svg]:size-5",
                                            "group-data-[collapsible=icon]:size-11! group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-0!",
                                            active &&
                                                "bg-blue-600 text-white shadow-md hover:bg-blue-600 hover:text-white",
                                        )}
                                    >
                                        <Comp
                                            href={
                                                exists ? route(item.url) : "#"
                                            }
                                        >
                                            <item.icon
                                                strokeWidth={1.75}
                                                className={cn(
                                                    "transition-colors",
                                                    !active &&
                                                        "text-slate-400 group-hover/menu-item:text-white",
                                                )}
                                            />
                                            <span className="group-data-[collapsible=icon]:hidden">
                                                {item.title}
                                            </span>
                                            {active && (
                                                <ChevronRight className="ml-auto size-4 opacity-70 group-data-[collapsible=icon]:hidden" />
                                            )}
                                        </Comp>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            );
                        })}
                    </SidebarMenu>
                </SidebarGroup>
            </SidebarContent>

            {/* Footer */}
            <SidebarFooter className="gap-3 border-t border-white/10 pt-4">
                <div className="flex items-center gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-500 text-sm font-bold text-white">
                        {initials}
                    </div>
                    {!collapsed && (
                        <div className="min-w-0 leading-tight">
                            <p className="truncate text-sm font-bold text-white">
                                {name}
                            </p>
                            <p className="truncate text-sm text-sky-300">
                                {role}
                            </p>
                        </div>
                    )}
                </div>

                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            asChild
                            tooltip="Logout"
                            className="h-10 rounded-xl font-semibold text-rose-300 hover:bg-white/5 hover:text-rose-200"
                        >
                            <Link
                                href={route("logout")}
                                method="post"
                                as="button"
                            >
                                <LogOut className="size-5" strokeWidth={1.75} />
                                <span className="group-data-[collapsible=icon]:hidden">
                                    Logout
                                </span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>

            <SidebarRail />
        </Sidebar>
    );
}

export default AppSidebar;
