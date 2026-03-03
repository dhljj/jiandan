"use client";

import { ChevronUp, ChevronDown, Play, SkipBack, SkipForward, Scissors, Layers } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

export function VideoTimelinePanel({ expanded = false, onToggle }: { expanded?: boolean, onToggle?: () => void }) {

    return (
        <div className={`absolute bottom-0 left-0 w-full bg-background/95 backdrop-blur-xl border-t border-border transition-all duration-300 z-20 flex flex-col shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)] ${expanded ? 'h-64' : 'h-12'}`}>
            {/* Header / Toolbar */}
            <div className="h-12 px-6 flex items-center justify-between cursor-pointer hover:bg-secondary/50 transition-colors" onClick={onToggle}>
                <div className="flex items-center gap-4">
                    <span className="text-sm font-semibold tracking-wide flex items-center gap-2">
                        <Layers className="w-4 h-4 text-primary" />
                        总合成 - 视频轴
                    </span>
                    {expanded && (
                        <div className="flex items-center gap-2 border-l border-border pl-4">
                            <Button size="icon" variant="ghost" className="w-8 h-8 rounded-full" onClick={(e) => e.stopPropagation()}><SkipBack className="w-4 h-4" /></Button>
                            <Button size="icon" variant="default" className="w-8 h-8 rounded-full shadow-md" onClick={(e) => e.stopPropagation()}><Play className="w-4 h-4" /></Button>
                            <Button size="icon" variant="ghost" className="w-8 h-8 rounded-full" onClick={(e) => e.stopPropagation()}><SkipForward className="w-4 h-4" /></Button>
                            <span className="text-xs font-mono ml-4 text-muted-foreground bg-secondary px-2 py-0.5 rounded-sm border border-border">00:00:12 / 00:01:24</span>
                            <Button size="icon" variant="ghost" className="w-8 h-8 rounded-full ml-4" onClick={(e) => e.stopPropagation()}><Scissors className="w-4 h-4 text-muted-foreground" /></Button>
                        </div>
                    )}
                </div>
                <Button size="icon" variant="ghost" className="w-8 h-8 rounded-full">
                    {expanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
                </Button>
            </div>

            {/* Expanded Timeline Content */}
            {expanded && (
                <div className="flex-1 p-4 pb-0 overflow-x-auto overflow-y-hidden flex flex-col gap-2 relative border-t border-border/50 bg-secondary/10">
                    {/* Timeline Grid Background */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px)] bg-[size:40px_100%]" />

                    {/* Tracks Container */}
                    <div className="relative z-10 w-[1200px] flex flex-col gap-2 pt-4">
                        {/* Main Video Track */}
                        <div className="flex h-12 bg-background rounded-md relative border border-border shadow-sm items-center px-2">
                            <span className="text-[10px] font-bold text-muted-foreground absolute left-4 w-16">视频轨 1</span>
                            <div className="ml-24 flex gap-1 h-8">
                                <div className="w-32 bg-blue-500/10 border border-blue-500/30 rounded flex items-center px-2 text-[10px] text-blue-700 font-medium">片头 (镜头 1-1)</div>
                                <div className="w-48 bg-blue-500/10 border border-blue-500/30 rounded flex items-center px-2 text-[10px] text-blue-700 font-medium overflow-hidden">
                                    <div className="w-full h-full bg-cover bg-center opacity-30 absolute inset-0 mix-blend-multiply" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=100&h=30&fit=crop")' }} />
                                    <span className="relative z-10">暗巷交锋 (镜头 1-2)</span>
                                </div>
                                <div className="w-24 bg-blue-500/10 border border-blue-500/30 rounded flex items-center px-2 text-[10px] text-blue-700 font-medium">特写 (镜头 1-3)</div>
                            </div>
                        </div>

                        {/* BGM Track */}
                        <div className="flex h-10 bg-background rounded-md relative border border-border shadow-sm items-center px-2">
                            <span className="text-[10px] font-bold text-muted-foreground absolute left-4 w-16">配乐轨</span>
                            <div className="ml-24 flex gap-1 h-6">
                                <div className="w-96 bg-orange-500/10 border border-orange-500/30 rounded flex items-center px-2 text-[10px] text-orange-700 font-medium">🎶 BGM: 赛博朋克重低音 (循环)</div>
                            </div>
                        </div>

                        {/* Voiceover Track */}
                        <div className="flex h-10 bg-background rounded-md relative border border-border shadow-sm items-center px-2">
                            <span className="text-[10px] font-bold text-muted-foreground absolute left-4 w-16">配音轨</span>
                            <div className="ml-24 flex gap-1 h-6 relative">
                                <div className="absolute left-[130px] w-32 bg-green-500/10 border border-green-500/30 rounded flex items-center px-2 text-[10px] text-green-700 font-medium">🎙️ 李雷: '惹错人了...'</div>
                            </div>
                        </div>
                    </div>

                    {/* Playhead Marker */}
                    <div className="absolute top-0 left-[260px] bottom-0 w-px bg-red-500 z-20 pointer-events-none">
                        <div className="w-0 h-0 border-l-[5px] border-r-[5px] border-t-[8px] border-l-transparent border-r-transparent border-t-red-500 absolute top-0 -left-[4.5px]"></div>
                    </div>
                </div>
            )}
        </div>
    )
}
