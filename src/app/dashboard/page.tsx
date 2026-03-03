import { MainLayout } from "@/components/layout/MainLayout";
import { Plus } from "lucide-react";
import Link from "next/link";

function renderProjectImage(img: string | null) {
    if (img === null) {
        return <div className="w-full h-full bg-[#f8f9fa] rounded-xl" />;
    }
    if (img === 'grid:blue') {
        return (
            <div className="w-full h-full grid grid-cols-2 grid-rows-2 gap-[1px] rounded-xl overflow-hidden">
                <img src="https://images.unsplash.com/photo-1618336753974-aae8e04506aa?w=200&h=120&fit=crop" className="w-full h-full object-cover" />
                <img src="https://images.unsplash.com/photo-1534447677768-be436bb09401?w=200&h=120&fit=crop" className="w-full h-full object-cover" />
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=120&fit=crop" className="w-full h-full object-cover" />
                <img src="https://images.unsplash.com/photo-1528696892704-5e1122852276?w=200&h=120&fit=crop" className="w-full h-full object-cover" />
            </div>
        );
    }
    if (img === 'shoes') {
        return (
            <div className="w-full h-full bg-white flex items-center justify-center p-4 rounded-xl relative">
                <span className="text-4xl">👟</span>
                <div className="absolute top-2 left-2 right-2 flex justify-between">
                    <span className="text-lg">🍌</span>
                    <div className="space-y-1 w-1/3">
                        <div className="h-1 bg-muted rounded w-full"></div>
                        <div className="h-1 bg-muted rounded w-2/3"></div>
                    </div>
                </div>
            </div>
        );
    }
    if (img === 'red-smoke') {
        return <img src="https://images.unsplash.com/photo-1525253086316-d0c936c814f8?w=400&h=300&fit=crop" className="w-full h-full object-cover rounded-xl" />;
    }
    if (img === 'shoes2') {
        return (
            <div className="w-full h-full bg-white flex items-center justify-center p-4 rounded-xl relative">
                <span className="text-4xl opacity-50">👠</span>
                <div className="absolute top-2 left-2 right-2 flex justify-between">
                    <span className="text-lg">🍌</span>
                    <div className="space-y-1 w-1/3">
                        <div className="h-1 bg-muted rounded w-full"></div>
                        <div className="h-1 bg-muted rounded w-2/3"></div>
                    </div>
                </div>
            </div>
        );
    }
    if (img === 'wireframe') {
        return (
            <div className="w-full h-full bg-slate-50 rounded-xl border border-dashed border-slate-200 p-2 flex flex-col gap-2">
                <div className="h-4 bg-slate-200 rounded w-1/3" />
                <div className="flex-1 bg-white border border-slate-200 rounded" />
            </div>
        );
    }
    if (img === 'orange-circles') {
        return (
            <div className="w-full h-full bg-white rounded-xl flex items-center justify-center gap-4">
                <div className="w-12 h-16 bg-orange-500 rounded-t-full rounded-b-xl" />
                <div className="w-12 h-16 bg-orange-500 rounded-t-full rounded-b-xl" />
            </div>
        );
    }
    if (img === 'basketball') {
        return (
            <div className="w-full h-full bg-black rounded-xl p-2 flex">
                <div className="w-3/5 h-full flex items-center justify-center bg-zinc-900 rounded-lg">
                    <div className="w-16 h-16 bg-orange-500 rounded-full border-2 border-black" />
                </div>
                <div className="w-2/5 h-full flex flex-col gap-2 pl-2">
                    <div className="flex-1 bg-zinc-900 rounded-lg" />
                    <div className="flex-1 bg-orange-500 rounded-lg border-2 border-black flex items-center justify-center">
                        <div className="w-8 h-8 bg-orange-600 rounded-full" />
                    </div>
                </div>
            </div>
        );
    }
    if (img === 'space') {
        return <img src="https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=400&h=300&fit=crop" className="w-full h-full object-cover rounded-xl grayscale" />;
    }
    if (img === 'people1') {
        return <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop" className="w-full h-full object-cover rounded-xl" />;
    }
    if (img === 'people2') {
        return <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&h=300&fit=crop" className="w-full h-full object-cover rounded-xl" />;
    }
    if (img === 'business') {
        return (
            <div className="w-full h-full grid grid-cols-2 grid-rows-2 gap-1 rounded-xl overflow-hidden grayscale">
                <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=150&fit=crop" className="w-full h-full object-cover" />
                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=150&fit=crop" className="w-full h-full object-cover" />
                <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&h=150&fit=crop" className="w-full h-full object-cover" />
                <img src="https://images.unsplash.com/photo-1556761175-5973e44fa752?w=200&h=150&fit=crop" className="w-full h-full object-cover" />
            </div>
        );
    }
    if (img === 'business1') {
        return (
            <div className="w-full h-full grid grid-cols-2 grid-rows-2 gap-1 rounded-xl overflow-hidden grayscale">
                <img src="https://images.unsplash.com/photo-1556761175-54097e54737b?w=200&h=150&fit=crop" className="w-full h-full object-cover" />
                <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&h=150&fit=crop" className="w-full h-full object-cover" />
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=150&fit=crop" className="w-full h-full object-cover" />
                <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=150&fit=crop" className="w-full h-full object-cover" />
            </div>
        );
    }
    if (img === 'red-icons') {
        return (
            <div className="w-full h-full bg-white rounded-xl flex items-center justify-center">
                <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center">
                    <div className="w-8 h-8 bg-black outline outline-2 outline-white" />
                </div>
            </div>
        );
    }
    if (img === 'blue-dashboard') {
        return (
            <div className="w-full h-full bg-slate-900 rounded-xl p-2 flex gap-2">
                <div className="w-1/2 h-full bg-slate-800 rounded flex flex-col gap-1 p-1">
                    <div className="h-2 w-1/2 bg-blue-500 rounded" />
                    <div className="flex-1 bg-slate-700 rounded" />
                </div>
                <div className="w-1/2 h-full flex flex-col gap-1">
                    <div className="h-1/2 bg-slate-800 rounded p-1">
                        <div className="h-full w-full border-b pb-1 mb-1 border-slate-600 flex items-end gap-1">
                            <div className="w-2 h-1/2 bg-blue-400 rounded-t" />
                            <div className="w-2 h-3/4 bg-blue-500 rounded-t" />
                            <div className="w-2 h-full bg-blue-600 rounded-t" />
                        </div>
                    </div>
                    <div className="h-1/2 bg-slate-800 rounded p-1 flex flex-col gap-1 justify-center">
                        <div className="h-1 w-full bg-slate-600 rounded-full"><div className="h-full w-2/3 bg-blue-500 rounded-full" /></div>
                        <div className="h-1 w-full bg-slate-600 rounded-full"><div className="h-full w-1/3 bg-blue-500 rounded-full" /></div>
                    </div>
                </div>
            </div>
        );
    }
    if (typeof img === 'string' && img.startsWith('http')) {
        return <img src={img} className="w-full h-full object-cover rounded-xl" />;
    }
    return <div className="w-full h-full bg-[#f8f9fa] rounded-xl" />;
}

export default function Dashboard() {
    return (
        <MainLayout>
            <div className="w-full max-w-[1400px] mx-auto pt-10 pb-20">
                <div className="mb-10">
                    <h1 className="text-xl font-bold tracking-tight text-foreground">项目</h1>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                    {/* Create New Block */}
                    <Link href="/workspace/new" className="group">
                        <div className="aspect-[4/3] bg-[#f8f9fa] rounded-2xl border border-border/60 flex flex-col items-center justify-center gap-3 transition-all duration-300 group-hover:border-black/20 group-hover:shadow-md group-hover:-translate-y-1">
                            <div className="w-6 h-6 flex items-center justify-center text-muted-foreground group-hover:text-black transition-colors">
                                <Plus className="w-5 h-5" />
                            </div>
                            <span className="text-[13px] font-semibold text-muted-foreground group-hover:text-black transition-colors">新建项目</span>
                        </div>
                        <div className="mt-3 px-1 h-10" />
                    </Link>

                    {/* Mock Projects Loop */}
                    {[
                        { title: 'Untitled', date: '更改于 2025-05-22', img: null },
                        { title: 'Untitled', date: '更改于 2025-05-18', img: 'https://images.unsplash.com/photo-1541562232579-512a21360020?w=400&h=300&fit=crop' },
                        { title: '未命名', date: '更改于 2025-05-18', img: 'grid:blue' },
                        { title: '赛博朋克城市', date: '更改于 2025-05-17', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop' },
                        { title: 'Untitled', date: '更改于 2025-05-16', img: 'shoes' },
                        { title: 'Untitled', date: '更改于 2025-05-12', img: 'https://images.unsplash.com/photo-1504198458649-3128b932f49e?w=400&h=300&fit=crop' },
                        { title: 'Untitled', date: '更改于 2025-05-11', img: 'red-smoke' },
                        { title: 'Untitled', date: '更改于 2025-05-11', img: 'shoes2' },
                        { title: 'Untitled', date: '更改于 2025-05-02', img: 'wireframe' },
                        { title: 'Untitled', date: '更改于 2025-05-02', img: 'orange-circles' },
                        { title: 'Untitled', date: '更改于 2025-04-25', img: 'basketball' },
                        { title: 'Untitled', date: '更改于 2025-04-24', img: 'space' },
                        { title: 'Untitled', date: '更改于 2025-04-23', img: 'people1' },
                        { title: 'Untitled', date: '更改于 2025-04-22', img: 'people2' },
                        { title: 'Untitled', date: '更改于 2025-03-23', img: 'business' },
                        { title: 'Untitled', date: '更改于 2025-01-22', img: 'business1' },
                        { title: 'Untitled', date: '更改于 2025-01-10', img: 'red-icons' },
                        { title: 'Untitled', date: '更改于 2025-01-09', img: 'blue-dashboard' }
                    ].map((item, i) => (
                        <div key={i} className="group cursor-pointer">
                            <div className="aspect-[4/3] bg-white rounded-2xl border border-border/60 overflow-hidden relative shadow-sm transition-all duration-300 group-hover:shadow-md group-hover:-translate-y-1 p-1">
                                {renderProjectImage(item.img)}
                                <div className="absolute inset-x-1 bottom-1 h-1/3 bg-gradient-to-t from-black/5 to-transparent rounded-b-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                            </div>
                            <div className="mt-2.5 px-0.5">
                                <h3 className="font-semibold text-[13px] truncate text-foreground">{item.title}</h3>
                                <p className="text-[11px] text-muted-foreground mt-0.5">{item.date}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </MainLayout>
    );
}
