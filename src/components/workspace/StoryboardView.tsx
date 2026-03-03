import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Image as ImageIcon, Clapperboard, Settings2, RefreshCcw, Wand2, Type, PlaySquare, FileVideo, Film, Sparkles } from "lucide-react";

export function StoryboardView({ onQuote }: { onQuote?: (item: any) => void }) {
    return (
        <div className="w-full flex-1 flex h-full bg-background mt-20 px-6 pb-6 gap-6">
            {/* Left: Shot List Sidebar */}
            <div className="w-64 flex flex-col bg-card/40 backdrop-blur-md rounded-2xl border border-border shadow-sm overflow-hidden shrink-0">
                <div className="h-14 border-b border-border/50 flex items-center px-4 justify-between bg-secondary/30">
                    <h3 className="font-semibold text-sm flex items-center gap-2">
                        <Clapperboard className="w-4 h-4 text-primary" />
                        分镜序列
                    </h3>
                </div>
                <ScrollArea className="flex-1 p-3">
                    <div className="space-y-3">
                        {/* Active Shot */}
                        <div className="rounded-xl overflow-hidden border-2 border-primary relative cursor-pointer group">
                            <div className="aspect-video bg-muted relative">
                                <img src="https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=300&h=168&fit=crop" className="w-full h-full object-cover" alt="Shot 1" />
                            </div>
                            <div className="p-2 bg-background flex justify-between items-center text-xs">
                                <span className="font-bold">1-1 暗巷交锋</span>
                                <span className="text-[9px] bg-secondary px-1.5 py-0.5 rounded text-muted-foreground">已生成</span>
                            </div>
                        </div>

                        {/* Queued Shot */}
                        <div className="rounded-xl overflow-hidden border border-border bg-card relative cursor-pointer hover:border-primary/50 transition-colors opacity-70">
                            <div className="aspect-video bg-secondary relative">
                                <img src="https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=300&h=168&fit=crop" className="w-full h-full object-cover opacity-50 grayscale" alt="Shot 2" />
                            </div>
                            <div className="p-2 bg-background flex justify-between items-center text-xs">
                                <span className="font-semibold text-muted-foreground">1-2 刺客出刃</span>
                                <span className="text-[9px] bg-secondary px-1.5 py-0.5 rounded text-muted-foreground">排队中</span>
                            </div>
                        </div>

                        {/* Blank Shot */}
                        <div className="rounded-xl overflow-hidden border border-dashed border-border bg-transparent relative cursor-pointer hover:border-primary/50 transition-colors flex flex-col items-center justify-center aspect-[4/3] opacity-50">
                            <span className="text-xs text-muted-foreground">+ 新增分镜</span>
                        </div>
                    </div>
                </ScrollArea>
            </div>

            {/* Right: Detailed Shot Editor */}
            <div className="flex-1 flex flex-col bg-card/40 backdrop-blur-md rounded-2xl border border-border shadow-sm overflow-hidden">
                <div className="h-14 border-b border-border/50 flex items-center px-6 justify-between bg-secondary/10">
                    <div className="flex items-center gap-4">
                        <h3 className="font-bold text-lg">分镜 1-1</h3>
                        <span className="text-xs font-normal text-muted-foreground">暗巷交锋 - 远景</span>
                    </div>
                    <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="h-8 text-xs"><Settings2 className="w-3 h-3 mr-2" /> 调节关键帧</Button>
                        <Button size="sm" variant="default" className="h-8 text-xs rounded-full shadow-md" onClick={() => onQuote?.({ type: 'storyboard', title: '分镜 1-1: 暗巷交锋', agent: '美术指导' })}><Sparkles className="w-3 h-3 mr-2" /> 引用</Button>
                    </div>
                </div>

                <div className="flex-1 flex p-6 gap-6">
                    {/* Image/Video Viewport Main */}
                    <div className="w-2/3 flex items-center justify-center bg-card rounded-xl overflow-hidden pt-0 h-full">
                        <div className="w-full h-full flex flex-col border border-border rounded-xl bg-secondary/30 relative overflow-hidden shadow-inner flex-shrink-0">
                            {/* Top: Image View */}
                            <div className="flex-1 w-full border-b border-border bg-black relative flex items-center justify-center group overflow-hidden">
                                <img src="https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=1200&h=675&fit=contain" className="w-full h-full object-contain" alt="Main Edit Shot" />

                                {/* Toolbar overlay */}
                                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-background/80 backdrop-blur-xl border border-border rounded-full p-1.5 flex gap-1 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Button size="icon" variant="ghost" className="w-8 h-8 rounded-full" title="局部重绘"><Wand2 className="w-4 h-4" /></Button>
                                    <Button size="icon" variant="ghost" className="w-8 h-8 rounded-full" title="更换风格"><ImageIcon className="w-4 h-4" /></Button>
                                    <div className="w-px h-5 bg-border my-auto mx-1" />
                                    <Button size="icon" variant="ghost" className="w-8 h-8 rounded-full text-red-500 hover:bg-red-500/10 hover:text-red-600" title="删除重做"><RefreshCcw className="w-4 h-4" /></Button>
                                </div>
                            </div>
                            {/* Bottom: Video View */}
                            <div className="flex-1 w-full bg-black relative flex items-center justify-center group overflow-hidden">
                                <img src="https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=1200&h=675&fit=contain" className="w-full h-full object-contain opacity-70" alt="Video Preview" />
                                <div className="absolute inset-0 flex items-center justify-center pointer-events-none drop-shadow-md">
                                    <PlaySquare className="w-12 h-12 text-white/80" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Editor Panel */}
                    <div className="w-1/3 flex flex-col gap-4">
                        {/* Prompt Panel */}
                        <div className="flex-1 border border-border rounded-xl bg-background p-4 flex flex-col shadow-sm">
                            <div className="flex justify-between items-center mb-3">
                                <h4 className="text-sm font-bold text-foreground flex items-center gap-2"><ImageIcon className="w-4 h-4 text-primary" /> 画面描绘提示词</h4>
                                <Button variant="ghost" size="sm" className="h-6 px-3 text-[10px] text-primary hover:bg-primary/10 rounded-full shrink-0" onClick={() => onQuote?.({ type: 'prompt', title: '画面描绘提示词', agent: '美术指导' })}><Sparkles className="w-3 h-3 justify-center mr-1" />引用</Button>
                            </div>
                            <textarea
                                className="flex-1 w-full bg-secondary/20 border border-border/50 rounded-lg p-3 text-sm text-foreground focus:ring-1 focus:ring-primary outline-none transition-shadow resize-none"
                                defaultValue="杰作，8k分辨率，电影级光影。中景，李雷在黑暗的赛博朋克小巷中冷笑。霓虹灯倒影在水坑中，高对比度，戏剧性氛围。"
                            />
                            <div className="mt-3 flex gap-2 flex-wrap">
                                <span className="text-[10px] bg-secondary border border-border px-2 py-1 rounded-full text-muted-foreground flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-primary/50"></span>角色: 李雷</span>
                                <span className="text-[10px] bg-secondary border border-border px-2 py-1 rounded-full text-muted-foreground flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-orange-500/50"></span>场景: 暗巷</span>
                            </div>
                        </div>

                        {/* Dialogue/TTS Panel */}
                        <div className="h-1/3 border border-border rounded-xl bg-background p-4 flex flex-col shadow-sm">
                            <h4 className="text-sm font-bold text-foreground mb-3 flex items-center gap-2"><Type className="w-4 h-4 text-primary" /> 台词配音</h4>
                            <textarea
                                className="flex-1 w-full bg-secondary/20 border border-border/50 rounded-lg p-3 text-sm text-foreground focus:ring-1 focus:ring-primary outline-none transition-shadow resize-none"
                                defaultValue="李雷：'你们惹错人了。'"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
