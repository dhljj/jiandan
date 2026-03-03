import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { FileText, Wand2, Plus, Sparkles } from "lucide-react";

export function ScriptView({ onQuote }: { onQuote?: (item: any) => void }) {
    return (
        <div className="w-full flex-1 flex h-full bg-background mt-20 px-6 pb-6 gap-6">
            {/* Left: Source Text */}
            <div className="w-1/2 flex flex-col bg-card/40 backdrop-blur-md rounded-2xl border border-border shadow-sm overflow-hidden">
                <div className="h-14 border-b border-border/50 flex items-center px-4 justify-between bg-secondary/30">
                    <h3 className="font-semibold text-sm flex items-center gap-2">
                        <FileText className="w-4 h-4 text-primary" />
                        原著小说源文本
                    </h3>
                    <Button size="sm" variant="ghost" className="h-8 text-xs text-muted-foreground"><Wand2 className="w-3 h-3 mr-1" /> 重新解析</Button>
                </div>
                <div className="flex-1 p-6">
                    <textarea
                        className="w-full h-full bg-transparent resize-none outline-none text-foreground/90 leading-loose text-sm"
                        defaultValue="第一章：暗巷\n\n那是一个没有月亮的夜晚，赛博朋克都市的底层充满了霓虹灯管闪烁的电流声。\n\n李雷被三个改造人刺客逼入死胡同。\n\n他低头擦了擦嘴角的血迹，冷笑着抬起头：“你们惹错人了。”\n\n话音刚落，刺客们拔出了带有高频震荡🔪的短刃，朝他扑了过来..."
                    />
                </div>
            </div>

            {/* Right: Parsed Script Nodes */}
            <div className="w-1/2 flex flex-col bg-card/40 backdrop-blur-md rounded-2xl border border-border shadow-sm overflow-hidden">
                <div className="h-14 border-b border-border/50 flex items-center px-4 justify-between bg-secondary/30">
                    <h3 className="font-semibold text-sm flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        AI 解析出镜大纲
                    </h3>
                    <Button size="sm" variant="default" className="h-8 text-xs rounded-full"><Plus className="w-3 h-3 mr-1" /> 添加剧情块</Button>
                </div>
                <ScrollArea className="flex-1 p-6">
                    <div className="space-y-4">
                        <div className="p-4 rounded-xl border border-border bg-background shadow-sm hover:border-primary/50 transition-colors relative overflow-hidden group">
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary"></div>
                            <div className="flex justify-between items-center mb-3">
                                <Input defaultValue="第1幕：暗巷逼近" className="h-8 w-40 font-bold text-sm bg-secondary/30 border-transparent focus-visible:ring-1 hover:border-border px-2" />
                                <div className="flex items-center gap-2">
                                    <span className="text-[10px] text-muted-foreground bg-secondary px-2 py-0.5 rounded-sm">00:00 - 00:15</span>
                                    <Button variant="ghost" size="sm" className="h-6 px-3 text-[10px] text-primary hover:bg-primary/10 rounded-full shrink-0" onClick={() => onQuote?.({ type: 'script-act', title: '第1幕：暗巷逼近', agent: '编剧' })}><Sparkles className="w-3 h-3 justify-center mr-1" />引用</Button>
                                </div>
                            </div>
                            <p className="text-xs text-muted-foreground mb-3 leading-relaxed">
                                <span className="text-foreground font-semibold">动作：</span>
                                <textarea className="w-full mt-1 bg-transparent resize-none outline-none border-b border-dashed border-border/50 focus:border-primary/50" defaultValue="李雷被三名带有赛博义体的刺客逼入霓虹灯闪烁的死胡同。" />
                            </p>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                                <span className="text-foreground font-semibold">环境：</span>
                                <textarea className="w-full mt-1 bg-transparent resize-none outline-none border-b border-dashed border-border/50 focus:border-primary/50" defaultValue="黑夜，无月，霓虹闪烁，底层街道，脏乱。" />
                            </p>
                        </div>

                        <div className="p-4 rounded-xl border border-border bg-background shadow-sm hover:border-primary/50 transition-colors relative overflow-hidden group">
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-border group-hover:bg-primary/50 transition-colors"></div>
                            <div className="flex justify-between items-center mb-3">
                                <Input defaultValue="第2幕：绝地反击" className="h-8 w-40 font-bold text-sm bg-secondary/30 border-transparent focus-visible:ring-1 hover:border-border px-2" />
                                <div className="flex items-center gap-2">
                                    <span className="text-[10px] text-muted-foreground bg-secondary px-2 py-0.5 rounded-sm">00:15 - 00:30</span>
                                    <Button variant="ghost" size="sm" className="h-6 px-3 text-[10px] text-primary hover:bg-primary/10 rounded-full shrink-0" onClick={() => onQuote?.({ type: 'script-act', title: '第2幕：绝地反击', agent: '编剧' })}><Sparkles className="w-3 h-3 justify-center mr-1" />引用</Button>
                                </div>
                            </div>
                            <p className="text-xs text-muted-foreground mb-3 leading-relaxed">
                                <span className="text-foreground font-semibold">对白：</span>
                                <textarea className="w-full mt-1 bg-transparent resize-none outline-none border-b border-dashed border-border/50 focus:border-primary/50" defaultValue="【李雷】'你们惹错人了。'" />
                            </p>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                                <span className="text-foreground font-semibold">动作：</span>
                                <textarea className="w-full mt-1 bg-transparent resize-none outline-none border-b border-dashed border-border/50 focus:border-primary/50" defaultValue="刺客们拔出高频震荡刃扑向李雷，李雷擦拭血迹准备迎战。" />
                            </p>
                        </div>
                    </div>
                </ScrollArea>
            </div>
        </div>
    );
}
