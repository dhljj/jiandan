import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { UserCircle, Map, Upload, Sparkles, Filter } from "lucide-react";

export function AssetView({ onQuote }: { onQuote?: (item: any) => void }) {
    return (
        <div className="w-full flex-1 flex h-full bg-background mt-20 px-6 pb-6 gap-6">
            {/* Left: Assets List Sidebar */}
            <div className="w-1/4 flex flex-col bg-card/40 backdrop-blur-md rounded-2xl border border-border shadow-sm overflow-hidden min-w-[280px]">
                <div className="p-4 border-b border-border/50 space-y-4 bg-secondary/30">
                    <h3 className="font-semibold text-sm">资产库导航</h3>
                    <div className="flex bg-background rounded-full border border-border p-1">
                        <Button variant="secondary" size="sm" className="w-1/2 rounded-full h-8 text-xs"><UserCircle className="w-3 h-3 mr-2" /> 角色</Button>
                        <Button variant="ghost" size="sm" className="w-1/2 rounded-full h-8 text-xs text-muted-foreground"><Map className="w-3 h-3 mr-2" /> 场景</Button>
                    </div>
                </div>
                <ScrollArea className="flex-1 p-3">
                    <div className="space-y-1">
                        <Button variant="secondary" className="w-full justify-start h-12 text-sm font-medium border border-border">
                            <div className="w-6 h-6 rounded-full overflow-hidden mr-3 border border-border/50">
                                <img src="https://images.unsplash.com/photo-1560969184-10fe8719e047?w=100&h=100&fit=crop" className="w-full h-full object-cover" alt="Li Lei" />
                            </div>
                            李雷 (主角)
                        </Button>
                        <Button variant="ghost" className="w-full justify-start h-12 text-sm font-normal text-muted-foreground hover:text-foreground">
                            <div className="w-6 h-6 rounded-full overflow-hidden mr-3 bg-secondary border border-border/50" />
                            刺客A (配角)
                        </Button>
                        <Button variant="ghost" className="w-full justify-start h-12 text-sm font-normal text-muted-foreground hover:text-foreground">
                            <div className="w-6 h-6 rounded-full overflow-hidden mr-3 bg-secondary border border-border/50" />
                            刺客B (配角)
                        </Button>
                    </div>
                </ScrollArea>
                <div className="p-3 border-t border-border/50">
                    <Button variant="outline" className="w-full rounded-full border-dashed"><PlusIcon /> 新建资产</Button>
                </div>
            </div>

            {/* Right: Asset Detail Editor */}
            <div className="flex-1 flex flex-col bg-card/40 backdrop-blur-md rounded-2xl border border-border shadow-sm overflow-hidden">
                <div className="h-14 border-b border-border/50 flex items-center px-6 justify-between bg-secondary/10">
                    <h3 className="font-semibold text-lg flex items-center gap-2">
                        李雷 <span className="text-xs font-normal text-muted-foreground bg-secondary px-2 py-0.5 rounded-sm border border-border">角色资产</span>
                    </h3>
                    <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="h-8 text-xs"><Upload className="w-3 h-3 mr-2" /> 本地上传特征图</Button>
                        <Button size="sm" variant="default" className="h-8 text-xs rounded-full shadow-md"><Sparkles className="w-3 h-3 mr-2" /> AI生成特征图</Button>
                    </div>
                </div>

                <ScrollArea className="flex-1 p-8">
                    <div className="max-w-4xl mx-auto space-y-10">
                        {/* Concept Prompt */}
                        <section className="space-y-3">
                            <div className="flex justify-between items-center mb-1">
                                <h4 className="text-sm font-bold text-foreground">特征咒语</h4>
                                <Button variant="ghost" size="sm" className="h-6 px-3 text-[10px] text-primary hover:bg-primary/10 rounded-full shrink-0" onClick={() => onQuote?.({ type: 'asset-prompt', title: '角色特征咒语', agent: '角色设计师' })}><Sparkles className="w-3 h-3 justify-center mr-1" />引用</Button>
                            </div>
                            <textarea
                                className="w-full h-24 bg-background border border-border rounded-xl p-4 text-sm text-foreground focus:ring-1 focus:ring-primary outline-none transition-shadow"
                                defaultValue="1个男孩，20岁，凌乱的黑发，赛博朋克街头服饰，皮夹克，脸上有轻微划痕，发光的霓虹蓝色义体眼。"
                            />
                        </section>

                        {/* Multi-view References */}
                        <section className="space-y-4">
                            <div className="flex justify-between items-end">
                                <h4 className="text-sm font-bold text-foreground">多视图参考</h4>
                                <span className="text-xs text-muted-foreground">用于后续分镜生成时锁定面部一致性</span>
                            </div>
                            <div className="grid grid-cols-4 gap-4">
                                <div className="aspect-square bg-background border-2 border-primary rounded-xl overflow-hidden relative group">
                                    <img src="https://images.unsplash.com/photo-1560969184-10fe8719e047?w=400&h=400&fit=crop" className="w-full h-full object-cover" alt="Front" />
                                    <div className="absolute top-2 left-2 bg-background/80 backdrop-blur-md text-[10px] px-2 py-0.5 rounded-sm font-bold">正脸</div>
                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <Button variant="secondary" size="sm" className="h-7 text-[10px] rounded-full"><Upload className="w-3 h-3 mr-1" />替换视图</Button>
                                    </div>
                                </div>
                                <div className="aspect-square bg-background border border-border rounded-xl overflow-hidden relative group">
                                    <img src="https://images.unsplash.com/photo-1620121692029-d088224ddc74?w=400&h=400&fit=crop" className="w-full h-full object-cover" alt="Side" />
                                    <div className="absolute top-2 left-2 bg-background/80 backdrop-blur-md text-[10px] px-2 py-0.5 rounded-sm font-bold">侧脸</div>
                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <Button variant="secondary" size="sm" className="h-7 text-[10px] rounded-full"><Upload className="w-3 h-3 mr-1" />替换视图</Button>
                                    </div>
                                </div>
                                <div className="aspect-square bg-background border border-border rounded-xl overflow-hidden relative group">
                                    <img src="https://images.unsplash.com/photo-1535295972055-1c762f4483e5?w=400&h=400&fit=crop" className="w-full h-full object-cover" alt="Expression" />
                                    <div className="absolute top-2 left-2 bg-background/80 backdrop-blur-md text-[10px] px-2 py-0.5 rounded-sm font-bold">战损表情</div>
                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <Button variant="secondary" size="sm" className="h-7 text-[10px] rounded-full"><Upload className="w-3 h-3 mr-1" />替换视图</Button>
                                    </div>
                                </div>
                                <div className="aspect-square bg-secondary/50 border border-dashed border-border rounded-xl flex items-center justify-center cursor-pointer hover:bg-secondary transition-colors">
                                    <div className="text-center text-muted-foreground">
                                        <PlusIcon className="w-6 h-6 mx-auto mb-2 opacity-50" />
                                        <span className="text-xs">添加视图</span>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>
                </ScrollArea>
            </div>
        </div>
    );
}

function PlusIcon(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M5 12h14" />
            <path d="M12 5v14" />
        </svg>
    );
}
