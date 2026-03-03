import { Handle, Position } from '@xyflow/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Image as ImageIcon, Upload, Lock } from 'lucide-react';

export function AssetNode({ data }: { data: any }) {
    const items = data.images && data.images.length > 0 ? data.images : [1, 2, 3, 4, 5, 6];

    return (
        <Card className="w-[400px] shadow-2xl border-border bg-card/90 backdrop-blur-xl">
            <Handle type="target" position={Position.Top} className="w-3 h-3 bg-muted-foreground border-2 border-background" />
            <CardHeader className="py-4 border-b border-border bg-secondary/30">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-foreground/10 flex items-center justify-center">
                            <ImageIcon className="w-4 h-4 text-foreground" />
                        </div>
                        <CardTitle className="text-lg text-foreground">资产库: {data.name || "主角"}</CardTitle>
                    </div>
                    <button className="text-xs flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors">
                        <Upload className="w-3 h-3" /> 上传资产
                    </button>
                </div>
            </CardHeader>
            <CardContent className="p-4 flex flex-col gap-4">
                <div className="flex gap-2">
                    <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded-full">主创角色</span>
                    <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded-full">场景概念</span>
                    <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded-full">道具资产</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                    {items.map((item: any, i: number) => (
                        <div key={i} className="aspect-square bg-secondary rounded-md border border-border flex items-center justify-center relative group overflow-hidden shadow-sm">
                            {typeof item === 'string' ? (
                                <img src={item} alt="Asset view" className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                            ) : (
                                <span className="text-muted-foreground/30 text-xs">空位</span>
                            )}

                            {/* Hover overlay for locking action */}
                            <div className="absolute inset-0 bg-background/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10 cursor-pointer">
                                <div className="flex flex-col items-center gap-1">
                                    <Lock className="w-4 h-4 text-foreground" />
                                    <span className="text-[10px] font-medium text-foreground">固定视角</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
            <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-primary border-2 border-background" />
        </Card>
    );
}
