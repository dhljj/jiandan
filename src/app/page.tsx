import { MainLayout } from "@/components/layout/MainLayout";
import { Search, Upload, Sparkles, Wand2, Image as ImageIcon, Briefcase, Users, LayoutDashboard, Compass, Settings, Plus } from "lucide-react";
import Link from "next/link";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export default function Home() {
  return (
    <MainLayout>
      <div className="flex flex-col items-center justify-center min-h-[60vh] max-w-4xl mx-auto mt-12 mb-20 animate-in fade-in slide-in-from-bottom-8 duration-700 relative">

        {/* Promo Badge */}
        <div className="bg-amber-100 dark:bg-amber-950/30 text-amber-700 dark:text-amber-500 text-xs font-bold px-4 py-1.5 rounded-full mb-8 flex items-center gap-2 shadow-sm border border-amber-200 dark:border-amber-900/50 cursor-pointer hover:bg-amber-200 dark:hover:bg-amber-900/50 transition-colors">
          <Sparkles className="w-3 h-3 text-orange-500" />
          Nano banana 2 重磅发布，最高直降 50% ! <span className="ml-1 flex items-center text-orange-600">立即升级 <span className="ml-1">→</span></span>
        </div>

        {/* Hero Title */}
        <div className="flex flex-col items-center gap-2 mb-12">
          <h1 className="text-4xl sm:text-[40px] font-extrabold tracking-tight text-center flex items-center justify-center gap-3 w-full">
            <span className="w-9 h-9 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-lg text-xl shrink-0 font-serif">J</span>
            煎蛋 让设计更简单
          </h1>
          <p className="text-muted-foreground text-[15px] font-medium tracking-wide">
            懂你的设计代笔，帮你搞定一切
          </p>
        </div>

        {/* The Big Search Box */}
        <div className="w-full max-w-2xl bg-card border border-border rounded-3xl p-1.5 shadow-2xl shadow-black/5 hover:shadow-xl transition-shadow duration-500 focus-within:border-primary/30 focus-within:ring-4 focus-within:ring-primary/5 relative group">
          <form action="/workspace/new" className="flex items-center h-[52px] relative w-full bg-secondary/50 rounded-2xl overflow-hidden">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4 text-xs font-mono select-none">
              ✨
            </div>
            <input
              type="text"
              placeholder="煎蛋帮我做一个悬浮效果的按键风..."
              className="w-full h-full bg-transparent pl-12 pr-32 outline-none text-[15px] placeholder:text-muted-foreground/60 font-medium"
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <label className="w-[30px] h-[30px] rounded-full hover:bg-accent flex items-center justify-center text-muted-foreground cursor-pointer transition-colors">
                      <Upload className="w-[15px] h-[15px]" />
                      <input type="file" className="hidden" />
                    </label>
                  </TooltipTrigger>
                  <TooltipContent side="top" className="text-xs">上传参考图</TooltipContent>
                </Tooltip>
              </TooltipProvider>

              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <label className="w-[30px] h-[30px] rounded-full hover:bg-accent flex items-center justify-center text-muted-foreground cursor-pointer transition-colors">
                      <Settings className="w-[15px] h-[15px]" />
                    </label>
                  </TooltipTrigger>
                  <TooltipContent side="top" className="text-xs">工作流配置</TooltipContent>
                </Tooltip>
              </TooltipProvider>

              <button type="submit" className="w-[30px] h-[30px] ml-1 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:scale-105 transition-transform shadow-md">
                <span className="rotate-[-90deg] text-xs font-bold block pb-0.5">↓</span>
              </button>
            </div>
          </form>
        </div>

        {/* Quick Filters */}
        <div className="flex gap-2.5 mt-8 flex-wrap justify-center">
          <button className="text-[13px] font-medium px-4 py-[7px] rounded-full bg-card border border-border/80 hover:bg-secondary/50 transition-colors text-foreground flex items-center gap-1.5 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-orange-500" /> Nano Banana Flow
          </button>
          <button className="text-[13px] font-medium px-4 py-[7px] rounded-full bg-card border border-border/80 hover:bg-secondary/50 transition-colors text-foreground flex items-center gap-1.5 shadow-sm">
            <LayoutDashboard className="w-3.5 h-3.5 text-blue-500" /> UI Design
          </button>
          <button className="text-[13px] font-medium px-4 py-[7px] rounded-full bg-card border border-border/80 hover:bg-secondary/50 transition-colors text-foreground flex items-center gap-1.5 shadow-sm">
            <Compass className="w-3.5 h-3.5 text-green-500" /> Branding
          </button>
          <button className="text-[13px] font-medium px-4 py-[7px] rounded-full bg-card border border-border/80 hover:bg-secondary/50 transition-colors text-foreground flex items-center gap-1.5 shadow-sm">
            <ImageIcon className="w-3.5 h-3.5 text-purple-500" /> Illustration
          </button>
          <button className="text-[13px] font-medium px-4 py-[7px] rounded-full bg-card border border-border/80 hover:bg-secondary/50 transition-colors text-foreground flex items-center gap-1.5 shadow-sm">
            <Briefcase className="w-3.5 h-3.5 text-gray-500" /> E-commerce
          </button>
        </div>
      </div>

      {/* Recent & Discover Sections Container */}
      <div className="w-full max-w-[1200px] mx-auto space-y-16 pb-20">
        {/* Recent Projects */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[15px] font-bold tracking-tight text-foreground flex items-center">最近项目</h2>
            <Link href="/dashboard" className="text-[13px] text-muted-foreground hover:text-foreground transition-colors font-medium flex items-center gap-1">查看全部 <span className="text-lg leading-none">&rsaquo;</span></Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Create New Block */}
            <Link href="/workspace/new" className="group">
              <div className="aspect-[16/10] bg-secondary/30 rounded-[20px] border border-border/60 flex flex-col items-center justify-center gap-3 transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-md group-hover:-translate-y-0.5">
                <div className="w-8 h-8 rounded-full border border-muted-foreground/40 flex items-center justify-center text-muted-foreground group-hover:border-primary group-hover:text-primary transition-colors">
                  <Plus className="w-4 h-4" />
                </div>
                <span className="text-[13px] font-semibold text-muted-foreground group-hover:text-primary transition-colors">新建项目</span>
              </div>
            </Link>

            {/* Mock Recent Project 1 */}
            <div className="group cursor-pointer">
              <div className="aspect-[16/10] bg-card rounded-[20px] border border-border/60 overflow-hidden relative shadow-sm transition-all duration-300 group-hover:shadow-md group-hover:-translate-y-0.5 p-1.5">
                <img src="https://images.unsplash.com/photo-1541562232579-512a21360020?w=400&h=250&fit=crop" className="w-full h-full object-cover rounded-[14px]" alt="Project Cover" />
                <div className="absolute inset-x-2.5 bottom-2.5 h-1/2 bg-gradient-to-t from-black/40 dark:from-black/60 to-transparent rounded-b-[14px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </div>
              <div className="mt-2.5 px-0.5">
                <h3 className="font-semibold text-[13px] truncate text-foreground">Untitled</h3>
                <p className="text-[11px] text-muted-foreground mt-0.5">更改于 2025-05-18</p>
              </div>
            </div>

            {/* Mock Recent Project 2 */}
            <div className="group cursor-pointer">
              <div className="aspect-[16/10] bg-card rounded-[20px] border border-border/60 overflow-hidden relative shadow-sm transition-all duration-300 group-hover:shadow-md group-hover:-translate-y-0.5 p-1.5">
                <div className="w-full h-full grid grid-cols-2 grid-rows-2 gap-[1px] rounded-[14px] overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1618336753974-aae8e04506aa?w=200&h=120&fit=crop" className="w-full h-full object-cover" />
                  <img src="https://images.unsplash.com/photo-1534447677768-be436bb09401?w=200&h=120&fit=crop" className="w-full h-full object-cover" />
                  <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=120&fit=crop" className="w-full h-full object-cover" />
                  <img src="https://images.unsplash.com/photo-1528696892704-5e1122852276?w=200&h=120&fit=crop" className="w-full h-full object-cover" />
                </div>
                <div className="absolute inset-x-2.5 bottom-2.5 h-1/2 bg-gradient-to-t from-black/40 dark:from-black/60 to-transparent rounded-b-[14px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </div>
              <div className="mt-2.5 px-0.5">
                <h3 className="font-semibold text-[13px] truncate text-foreground">未命名</h3>
                <p className="text-[11px] text-muted-foreground mt-0.5">更改于 2025-05-18</p>
              </div>
            </div>

            {/* Mock Recent Project 3 */}
            <div className="group cursor-pointer">
              <div className="aspect-[16/10] bg-card rounded-[20px] border border-border/60 overflow-hidden relative shadow-sm transition-all duration-300 group-hover:shadow-md group-hover:-translate-y-0.5 p-1.5">
                <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop" className="w-full h-full object-cover rounded-[14px]" alt="Project Cover" />
                <div className="absolute inset-x-2.5 bottom-2.5 h-1/2 bg-gradient-to-t from-black/40 dark:from-black/60 to-transparent rounded-b-[14px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </div>
              <div className="mt-2.5 px-0.5">
                <h3 className="font-semibold text-[13px] truncate text-foreground">赛博朋克城市</h3>
                <p className="text-[11px] text-muted-foreground mt-0.5">更改于 2025-05-17</p>
              </div>
            </div>
          </div>
        </section>

        {/* Discover */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-[15px] font-bold tracking-tight text-foreground">灵感发现</h2>
          </div>
          {/* Discover Tabs */}
          <div className="flex gap-6 mb-8 border-b border-border/40 pb-2.5 overflow-x-auto hide-scrollbar">
            <button className="text-[13px] font-bold border-b-[3px] border-primary pb-2 text-foreground -mb-[11px]">全部</button>
            <button className="text-[13px] font-medium text-muted-foreground hover:text-foreground pb-2 whitespace-nowrap">角色设计</button>
            <button className="text-[13px] font-medium text-muted-foreground hover:text-foreground pb-2 whitespace-nowrap">海报设计</button>
            <button className="text-[13px] font-medium text-muted-foreground hover:text-foreground pb-2 whitespace-nowrap">插画</button>
            <button className="text-[13px] font-medium text-muted-foreground hover:text-foreground pb-2 whitespace-nowrap">UI设计</button>
            <button className="text-[13px] font-medium text-muted-foreground hover:text-foreground pb-2 whitespace-nowrap">产品设计</button>
            <button className="text-[13px] font-medium text-muted-foreground hover:text-foreground pb-2 whitespace-nowrap">建筑设计</button>
          </div>

          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {/* Masonry Items... */}
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className={`break-inside-avoid rounded-2xl overflow-hidden cursor-pointer group shadow-sm hover:shadow-lg transition-all duration-300 bg-card border border-border/40 relative`}>
                <div className="p-1">
                  <div className="relative rounded-[12px] overflow-hidden">
                    <img
                      src={`https://images.unsplash.com/photo-${[
                        '1494790108377-be9c29b29330',
                        '1534447677768-be436bb09401',
                        '1618336753974-aae8e04506aa',
                        '1528696892704-5e1122852276',
                        '1506452305024-9d3f02d1c9b5',
                        '1533929736458-ca588d08c8be',
                        '1560969184-10fe8719e047',
                        '1541562232579-512a21360020',
                        '1551288049-bebda4e38f71',
                        '1504198458649-3128b932f49e',
                        '1518709268805-4e9042af9f23',
                        '1535295972055-1c762f4483e5'
                      ][i % 12]}?w=600&fit=crop`}
                      className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      style={{ aspectRatio: i % 4 === 0 ? '3/4' : (i % 3 === 0 ? '4/3' : '1/1') }}
                    />
                    <div className="absolute inset-0 bg-black/20 dark:bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                  </div>
                </div>
                <div className="px-3 py-2.5 bg-card">
                  <h4 className="text-[12px] font-bold truncate text-foreground mb-1">Inspiration Design {i + 1}</h4>
                  <div className="flex justify-between items-center text-[11px] text-muted-foreground font-medium">
                    <span className="flex items-center gap-1.5">
                      <span className="w-4 h-4 rounded-full bg-secondary overflow-hidden">
                        <img src={`https://i.pravatar.cc/100?img=${(i % 10) + 1}`} className="w-full h-full object-cover" />
                      </span>
                      Creator {i + 1}
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="flex items-center gap-0.5"><span className="text-[10px]">👁</span> 1.{i}k</span>
                      <span className="flex items-center gap-0.5"><span className="text-[10px]">❤</span> {23 + i * 5}</span>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
