"use client";

import { useMemo, useState, useEffect } from "react";
import { ReactFlow, Background, Controls, NodeTypes, MiniMap, Node, Edge, useNodesState, useEdgesState } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { Button } from "@/components/ui/button";
import { ScriptNode } from "@/components/workspace/ScriptNode";
import { AssetNode } from "@/components/workspace/AssetNode";
import { StoryboardNode } from "@/components/workspace/StoryboardNode";
import { ChatPanel } from "@/components/workspace/ChatPanel";
import { VideoTimelinePanel } from "@/components/workspace/VideoTimelinePanel";
import { ScriptView } from "@/components/workspace/ScriptView";
import { AssetView } from "@/components/workspace/AssetView";
import { StoryboardView } from "@/components/workspace/StoryboardView";
import { NewProjectConfigModal } from "@/components/workspace/NewProjectConfigModal";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";

type TabMode = 'all' | 'script' | 'assets' | 'storyboard' | 'composite';

// Script Data Mock
const scriptNodes: Node[] = [
    {
        id: 'script-1',
        type: 'scriptNode',
        position: { x: 50, y: 100 },
        data: { content: "第1集：暗巷反击\n\n[动作描写]\n李雷被刺客逼入死胡同。\n\n[对白]\n李雷：'你们惹错人了。'\n刺客们：*拔出利刃*" }
    }
];

const assetNodes: Node[] = [
    {
        id: 'asset-1',
        type: 'assetNode',
        position: { x: 450, y: -50 },
        data: {
            name: "Li Lei",
            images: [
                "https://images.unsplash.com/photo-1560969184-10fe8719e047?w=200&h=200&fit=crop",
                "https://images.unsplash.com/photo-1620121692029-d088224ddc74?w=200&h=200&fit=crop",
                "https://images.unsplash.com/photo-1535295972055-1c762f4483e5?w=200&h=200&fit=crop"
            ]
        }
    }
];

const storyboardNodes: Node[] = [
    {
        id: 'shot-1',
        type: 'storyboardNode',
        position: { x: 950, y: -100 },
        data: {
            shotId: "1-1",
            prompt: "Masterpiece, close up, Li Lei smirking in dark alley, neon lights, high contrast...",
            status: "Rendering",
            imageUrl: "https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=600&h=337&fit=crop"
        }
    },
    {
        id: 'shot-2',
        type: 'storyboardNode',
        position: { x: 950, y: 250 },
        data: {
            shotId: "1-2",
            prompt: "Dynamic angle, Assassins drawing blades, motion blur, rain drops...",
            status: "Queued",
            imageUrl: "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=600&h=337&fit=crop"
        }
    }
];

// Combine all for default / 'all' view
const allNodes = [...scriptNodes, ...assetNodes, ...storyboardNodes];

const initialEdges: Edge[] = [
    { id: 'e-script-asset', source: 'script-1', target: 'asset-1', animated: true, style: { stroke: '#888' } },
    { id: 'e-asset-shot1', source: 'asset-1', target: 'shot-1', style: { stroke: '#888' } },
    { id: 'e-asset-shot2', source: 'asset-1', target: 'shot-2', style: { stroke: '#888' } },
];

export default function WorkspacePage() {
    const [chatExpanded, setChatExpanded] = useState(true);
    const [activeTab, setActiveTab] = useState<TabMode>('all');
    const [videoExpanded, setVideoExpanded] = useState(false);
    const [activeQuote, setActiveQuote] = useState<any>(null);
    const [showConfigModal, setShowConfigModal] = useState(true);

    const [nodes, setNodes, onNodesChange] = useNodesState(allNodes);
    const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

    useEffect(() => {
        if (activeTab === 'composite') {
            setVideoExpanded(true);
        }
    }, [activeTab]);

    // Register custom nodes
    const nodeTypes: NodeTypes = useMemo(() => ({
        scriptNode: ScriptNode,
        assetNode: AssetNode,
        storyboardNode: StoryboardNode,
    }), []);

    // Filter nodes based on active tab
    const displayNodes = useMemo(() => {
        switch (activeTab) {
            case 'script': return scriptNodes;
            case 'assets': return assetNodes;
            case 'storyboard': return storyboardNodes;
            case 'composite': return []; // Composite mode might show nothing on canvas, relies on Timeline
            default: return allNodes;
        }
    }, [activeTab]);

    const handleQuote = (item: any) => {
        setActiveQuote(item);
        if (!chatExpanded) setChatExpanded(true);
    };

    const handleNodeClick = (_: React.MouseEvent, node: Node) => {
        if (node.type === 'scriptNode') setActiveTab('script');
        else if (node.type === 'assetNode') setActiveTab('assets');
        else if (node.type === 'storyboardNode') setActiveTab('storyboard');
    };

    return (
        <div className="flex h-screen w-full bg-background overflow-hidden text-foreground font-sans">
            {/* LEFT: Infinite Canvas (React Flow) */}
            <div className={`relative transition-all duration-300 ${chatExpanded ? 'w-[70%]' : 'w-[95%]'} h-full bg-background flex flex-col`}>

                {/* Top toolbar */}
                <div className="absolute top-6 left-6 z-10 flex gap-4 items-center">
                    <Link href="/dashboard">
                        <Button variant="ghost" size="sm" className="shadow-lg backdrop-blur-xl bg-background/80 border border-border text-xs font-semibold h-8 px-3 rounded-full hover:bg-secondary transition-all">
                            <ChevronLeft className="w-4 h-4 mr-1" />
                            项目管理
                        </Button>
                    </Link>
                    <Button variant="secondary" size="sm" className="shadow-lg backdrop-blur-xl bg-background/80 border-border text-xs font-semibold tracking-wide h-8 rounded-full">
                        <span className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse" />
                        项目_首版
                    </Button>
                    <Button variant="outline" size="sm" className="shadow-lg backdrop-blur-md bg-background/80 border-border text-xs h-8 rounded-full">
                        导出项目
                    </Button>
                </div>

                {/* Top Center Tabs */}
                <div className="absolute top-6 left-1/2 -translate-x-1/2 z-10 flex bg-background/80 backdrop-blur-md p-1.5 border border-border shadow-sm rounded-full">
                    <Button variant={activeTab === 'all' ? "secondary" : "ghost"} size="sm" onClick={() => setActiveTab('all')} className="rounded-full px-5 font-semibold transition-all h-8 text-xs">全局总览</Button>
                    <Button variant={activeTab === 'script' ? "secondary" : "ghost"} size="sm" onClick={() => setActiveTab('script')} className="rounded-full px-5 font-semibold transition-all h-8 text-xs">剧情解析</Button>
                    <Button variant={activeTab === 'assets' ? "secondary" : "ghost"} size="sm" onClick={() => setActiveTab('assets')} className="rounded-full px-5 font-semibold transition-all h-8 text-xs">资产库</Button>
                    <Button variant={activeTab === 'storyboard' ? "secondary" : "ghost"} size="sm" onClick={() => setActiveTab('storyboard')} className="rounded-full px-5 font-semibold transition-all h-8 text-xs">分镜流</Button>
                    <Button variant={activeTab === 'composite' ? "secondary" : "ghost"} size="sm" onClick={() => setActiveTab('composite')} className="rounded-full px-5 font-semibold transition-all h-8 text-xs">合成导出</Button>
                </div>

                {/* Viewport Area */}
                <div className="w-full flex-1 relative flex">
                    {activeTab === 'all' || activeTab === 'composite' ? (
                        <ReactFlow
                            nodes={activeTab === 'all' ? nodes : []}
                            edges={activeTab === 'all' ? edges : []}
                            onNodesChange={onNodesChange}
                            onEdgesChange={onEdgesChange}
                            onNodeClick={activeTab === 'all' ? handleNodeClick : undefined}
                            nodeTypes={nodeTypes}
                            colorMode="light"
                            fitView
                            fitViewOptions={{ padding: 0.2, maxZoom: 1 }}
                            className="bg-dot-pattern absolute inset-0"
                        >
                            <Background color="#ccc" gap={24} size={2} />
                            <Controls className="fill-foreground bg-background/80 backdrop-blur-md border-border shadow-md" />
                            <MiniMap className="bg-background/80 backdrop-blur-md border border-border shadow-md" nodeColor="#e5e5e5" maskColor="rgba(255,255,255,0.5)" />
                        </ReactFlow>
                    ) : activeTab === 'script' ? (
                        <ScriptView onQuote={handleQuote} />
                    ) : activeTab === 'assets' ? (
                        <AssetView onQuote={handleQuote} />
                    ) : activeTab === 'storyboard' ? (
                        <StoryboardView onQuote={handleQuote} />
                    ) : null}

                    {/* Bottom Video Timeline Panel - Only display in composite view */}
                    {activeTab === 'composite' && (
                        <VideoTimelinePanel expanded={videoExpanded} onToggle={() => setVideoExpanded(!videoExpanded)} />
                    )}
                </div>
            </div>

            {/* RIGHT: Agent Chat Dialog Component */}
            <ChatPanel expanded={chatExpanded} onToggle={() => setChatExpanded(!chatExpanded)} activeQuote={activeQuote} onClearQuote={() => setActiveQuote(null)} />

            {/* Config Modal on entry */}
            <NewProjectConfigModal open={showConfigModal} onOpenChange={setShowConfigModal} onConfirm={() => setShowConfigModal(false)} />
        </div>
    );
}
