import Link from "next/link";
import { Plus, Home, FolderKanban, User, Settings, Globe } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export function MainLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex h-screen w-full bg-background text-foreground font-sans overflow-hidden">
            {/* Left Floating Sidebar */}
            <aside className="w-16 h-[calc(100vh-48px)] my-6 ml-6 bg-card border border-border/50 rounded-2xl shadow-sm flex flex-col items-center py-6 gap-6 z-40 shrink-0">
                <Link href="/" className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center hover:scale-105 transition-transform shadow-md">
                    <span className="font-bold text-lg">J</span>
                </Link>

                <div className="flex-1 flex flex-col gap-4 w-full px-3 mt-4">
                    <button className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto hover:scale-105 transition-transform shadow-sm group relative">
                        <Plus className="w-5 h-5" />
                        <span className="absolute left-14 bg-primary text-primary-foreground text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">新建项目</span>
                    </button>

                    <div className="w-8 h-px bg-border mx-auto my-2" />

                    <Link href="/" className="w-10 h-10 rounded-xl hover:bg-secondary text-muted-foreground hover:text-foreground flex items-center justify-center mx-auto transition-colors group relative">
                        <Home className="w-5 h-5" />
                        <span className="absolute left-14 bg-primary text-primary-foreground text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">首页</span>
                    </Link>
                    <Link href="/dashboard" className="w-10 h-10 rounded-xl hover:bg-secondary text-muted-foreground hover:text-foreground flex items-center justify-center mx-auto transition-colors group relative">
                        <FolderKanban className="w-5 h-5" />
                        <span className="absolute left-14 bg-primary text-primary-foreground text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">所有项目</span>
                    </Link>
                    <Link href="#" className="w-10 h-10 rounded-xl hover:bg-secondary text-muted-foreground hover:text-foreground flex items-center justify-center mx-auto transition-colors group relative">
                        <User className="w-5 h-5" />
                        <span className="absolute left-14 bg-primary text-primary-foreground text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">个人中心</span>
                    </Link>
                </div>

                <div className="mt-auto">
                    <Link href="#" className="w-10 h-10 rounded-xl hover:bg-secondary text-muted-foreground hover:text-foreground flex items-center justify-center transition-colors group relative">
                        <Settings className="w-5 h-5" />
                        <span className="absolute left-14 bg-primary text-primary-foreground text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">设置</span>
                    </Link>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col h-full relative overflow-hidden">
                {/* Top Header */}
                <header className="h-20 w-full flex items-center justify-end px-12 shrink-0 z-30">
                    <div className="flex items-center gap-6">
                        <ThemeToggle />
                        <button className="text-sm font-medium text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors">
                            简体中文 <Globe className="w-4 h-4 ml-1 opacity-50" />
                        </button>
                        <div className="w-px h-4 bg-border" />
                        <div className="flex items-center gap-3">
                            <button className="text-sm font-medium hover:text-muted-foreground transition-colors px-2">登录</button>
                            <button className="bg-primary text-primary-foreground text-sm font-medium px-5 py-2 rounded-full hover:bg-primary/90 transition-colors shadow-sm">
                                免费注册
                            </button>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-y-auto px-12 pb-12 scroll-smooth">
                    {children}
                </main>
            </div>
        </div>
    );
}
