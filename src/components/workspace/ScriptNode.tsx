import { Handle, Position } from '@xyflow/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { FileText } from 'lucide-react';

export function ScriptNode({ data }: { data: any }) {
    return (
        <Card className="w-[350px] shadow-2xl border-border bg-card/90 backdrop-blur-xl">
            <Handle type="target" position={Position.Top} className="w-3 h-3 bg-muted-foreground border-2 border-background" />
            <CardHeader className="py-4 border-b border-border/50 bg-secondary/30">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                        <FileText className="w-4 h-4 text-primary" />
                    </div>
                    <CardTitle className="text-lg">剧情解析 (Script Outline)</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="p-0">
                <ScrollArea className="h-[250px] p-4 text-sm text-foreground leading-relaxed whitespace-pre-wrap flex flex-col gap-4">
                    <div className="space-y-2 mb-4">
                        <h4 className="font-bold text-primary">第1幕：暗巷逼近</h4>
                        <span className="text-[10px] text-muted-foreground bg-secondary px-2 py-0.5 rounded-sm">00:00 - 00:15</span>
                        <p className="text-xs text-muted-foreground bg-secondary/30 p-2 rounded">
                            {data.act1 || "[动作描写]\n李雷被刺客逼入死胡同。\n\n[环境描写]\n赛博朋克风格的暗巷，雨后积水倒映着闪烁的霓虹灯牌..."}
                        </p>
                    </div>
                    <div className="space-y-2">
                        <h4 className="font-bold text-primary">第2幕：绝地反击</h4>
                        <span className="text-[10px] text-muted-foreground bg-secondary px-2 py-0.5 rounded-sm">00:15 - 00:30</span>
                        <p className="text-xs text-muted-foreground bg-secondary/30 p-2 rounded">
                            {data.act2 || "[动作描写]\n李雷在角落里突然启动身上的义体装备爆发反击...\n\n[对白]\n李雷：'你们惹错人了。'"}
                        </p>
                    </div>
                </ScrollArea>
            </CardContent>
            <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-primary border-2 border-background" />
        </Card>
    );
}
