import { useState } from "react";
import { Maximize2, Minimize2, Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function ChatPanel({ expanded, onToggle, activeQuote, onClearQuote }: { expanded: boolean, onToggle: () => void, activeQuote?: any, onClearQuote?: () => void }) {
    return (
        <div className={`transition-all duration-300 ${expanded ? 'w-[30%]' : 'w-[5%]'} h-full flex flex-col bg-card/10 relative border-l border-border/50 shadow-2xl`}>
            {/* Toggle Panel Button */}
            <Button
                variant="ghost"
                size="icon"
                className="absolute -left-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full border border-border bg-secondary shadow-md hover:scale-110 transition-transform"
                onClick={onToggle}
            >
                {expanded ? <Minimize2 className="w-4 h-4 text-muted-foreground" /> : <Maximize2 className="w-4 h-4 text-muted-foreground" />}
            </Button>

            {expanded && (
                <>
                    {/* Chat header */}
                    <div className="h-14 border-b border-border/50 flex items-center px-4 justify-between bg-card/40 backdrop-blur-md">
                        <div className="flex items-center gap-2">
                            <Sparkles className="w-4 h-4 text-primary animate-pulse" />
                            <h3 className="font-semibold text-sm tracking-wide">AI 核心调度组</h3>
                        </div>
                        <span className="text-[10px] text-muted-foreground border border-border/50 px-2 py-0.5 rounded-full bg-secondary/30 uppercase tracking-widest font-mono">
                            在线
                        </span>
                    </div>

                    {/* Message Area */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-6">
                        <div className="text-center text-[11px] uppercase tracking-widest text-muted-foreground/60 my-4 flex items-center gap-4">
                            <div className="h-px bg-border flex-1" />
                            工作区已初始化
                            <div className="h-px bg-border flex-1" />
                        </div>

                        {/* System/Agent Message */}
                        <div className="flex gap-3 items-start group">
                            <div className="w-8 h-8 rounded-full bg-foreground flex items-center justify-center shrink-0 shadow-sm border border-border/50">
                                <span className="text-background text-[10px] font-bold tracking-tighter">编剧</span>
                            </div>
                            <div className="bg-secondary/40 rounded-2xl rounded-tl-sm p-4 text-sm text-foreground/90 border border-border/50 shadow-sm flex flex-col gap-2">
                                <span className="text-xs font-semibold text-muted-foreground">@AI 编剧 (Screenwriter)</span>
                                <p className="leading-relaxed">老板你好。我已经解析完剧本了，在画布中央生成了“第一集结构大纲”节点。接下来需要我呼叫 <span className="text-primary font-medium">@角色设计师</span> 来梳理主角资产吗？</p>
                            </div>
                        </div>

                        {/* User Message */}
                        <div className="flex gap-3 justify-end items-start group">
                            <div className="bg-primary/10 rounded-2xl rounded-tr-sm p-4 text-sm text-foreground border border-primary/20 shadow-sm">
                                <p className="leading-relaxed">准奏。锁定男主“李雷”定妆库，风格定死赛博朋克风。</p>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center shrink-0 border border-border">
                                <span className="text-foreground text-[10px] font-bold tracking-tighter">真导</span>
                            </div>
                        </div>
                    </div>

                    {/* Input Area */}
                    <div className="p-4 border-t border-border/50 bg-card/40 backdrop-blur-md flex flex-col gap-2 relative">
                        {activeQuote && (
                            <div className="bg-secondary/50 rounded-lg p-2 flex items-start gap-2 border border-primary/20 relative group">
                                <Sparkles className="w-3 h-3 text-primary mt-0.5 shrink-0" />
                                <div className="flex flex-col">
                                    <span className="text-[10px] font-bold text-foreground">引用: {activeQuote.title}</span>
                                    <span className="text-[9px] text-muted-foreground">已自动呼叫 @{activeQuote.agent}</span>
                                </div>
                                <Button size="icon" variant="ghost" className="absolute top-1 right-1 w-4 h-4 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" onClick={onClearQuote}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                                </Button>
                            </div>
                        )}
                        <div className="relative group">
                            <Input
                                placeholder="输入 @ 指派专属 AI 任务..."
                                defaultValue={activeQuote ? `@${activeQuote.agent} 请根据引用内容进行调整：` : ""}
                                key={activeQuote?.title || "empty"}
                                className="pr-10 rounded-xl bg-secondary/50 border-border/50 focus-visible:ring-1 focus-visible:ring-primary/50 transition-all h-10 shadow-inner"
                            />
                            <Button size="icon" variant="ghost" className="absolute right-1 top-1 w-8 h-8 rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                                <Send className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
