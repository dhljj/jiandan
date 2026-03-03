import { Handle, Position } from '@xyflow/react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Clapperboard, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function StoryboardNode({ data }: { data: any }) {
    return (
        <Card className="w-[320px] shadow-2xl border-border bg-card/90 backdrop-blur-xl overflow-hidden group">
            <Handle type="target" position={Position.Top} className="w-3 h-3 bg-muted-foreground border-2 border-background" />

            {/* Header Info */}
            <CardHeader className="p-3 bg-secondary/50 flex flex-row items-center justify-between border-b border-border">
                <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                    <Clapperboard className="w-3 h-3" /> 分镜 {data.shotId || "1"}
                </div>
                <div className="text-[10px] bg-background px-2 py-0.5 rounded-full border border-border text-foreground">
                    {data.status || "已生成"}
                </div>
            </CardHeader>

            {/* Main Image Viewport */}
            <CardContent className="p-0 aspect-video bg-secondary relative flex items-center justify-center overflow-hidden">
                {data.imageUrl ? (
                    <img src={data.imageUrl} alt="Shot" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                ) : (
                    <>
                        <div className="absolute inset-0 bg-gradient-to-tr from-secondary to-primary/10 opacity-30" />
                        <span className="text-muted-foreground text-sm italic z-10">[正在渲染画面...]</span>
                    </>
                )}

                {/* Hover Overlay Actions */}
                <div className="absolute inset-0 bg-background/40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 z-20">
                    <Button size="sm" variant="default" className="h-7 text-xs rounded-full shadow-lg">
                        <RefreshCw className="w-3 h-3 mr-1" /> 重绘
                    </Button>
                </div>
            </CardContent>

            {/* Dialogue / Prompt Box */}
            <CardFooter className="p-3 bg-card border-t border-border flex flex-col items-start gap-2">
                <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                    <span className="font-bold text-foreground">提示词(Prompt):</span> {data.prompt || "中景，一个男孩在霓虹城市街头漫步..."}
                </p>
                <div className="w-full text-xs font-semibold px-2 py-1.5 bg-secondary rounded-md border border-border flex items-center gap-2 text-foreground">
                    <span>🗣</span> "是时候打破限制了。"
                </div>
            </CardFooter>

            <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-primary border-2 border-background" />
        </Card>
    );
}
