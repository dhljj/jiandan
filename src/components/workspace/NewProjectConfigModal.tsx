import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { ChevronDown, Monitor, CheckCircle2 } from "lucide-react";

export function NewProjectConfigModal({ open, onOpenChange, onConfirm }: { open: boolean, onOpenChange: (open: boolean) => void, onConfirm: () => void }) {
    const [audioEnabled, setAudioEnabled] = useState(true);
    const [workflow, setWorkflow] = useState<'direct' | 'storyboard'>('storyboard');
    const [style, setStyle] = useState('日韩动漫');

    const styles = [
        { name: '动漫-日韩', id: '日韩动漫', image: 'https://images.unsplash.com/photo-1541562232579-512a21360020?w=300&h=300&fit=crop' },
        { name: '3D CG', id: '3dcg', image: 'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?w=300&h=300&fit=crop' },
        { name: '3D-皮克斯卡通', id: 'pixar', image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=300&h=300&fit=crop' },
        { name: '写实-真人', id: 'realism', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop' },
        { name: '国风3D', id: 'guofeng', hot: true, image: 'https://images.unsplash.com/photo-1528696892704-5e1122852276?w=300&h=300&fit=crop' },
        { name: '动漫-Q版可爱', id: 'chibi', image: 'https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=300&h=300&fit=crop' },
        { name: '动漫-新海诚', id: 'shinkai', image: 'https://images.unsplash.com/photo-1506452305024-9d3f02d1c9b5?w=300&h=300&fit=crop' },
        { name: '动漫-吉卜力', id: 'ghibli', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=300&h=300&fit=crop' },
    ];

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-[760px] max-h-[90vh] overflow-y-auto sm:rounded-3xl p-8 bg-background border border-border shadow-2xl">
                <DialogHeader className="mb-6">
                    <DialogTitle className="text-xl font-bold tracking-wide">请先配置基础设置</DialogTitle>
                </DialogHeader>

                <div className="space-y-8">
                    {/* Top Selectors row 1 */}
                    <div className="grid grid-cols-3 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-muted-foreground">语言</label>
                            <div className="relative">
                                <select className="w-full h-11 pl-4 pr-10 appearance-none bg-secondary/50 border border-border/50 rounded-xl text-sm focus:ring-2 focus:ring-primary/50 outline-none">
                                    <option>English</option>
                                    <option>中文</option>
                                </select>
                                <ChevronDown className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-muted-foreground">影片比例</label>
                            <div className="relative">
                                <select className="w-full h-11 pl-4 pr-10 appearance-none bg-secondary/50 border border-border/50 rounded-xl text-sm focus:ring-2 focus:ring-primary/50 outline-none">
                                    <option>🖥 16:9</option>
                                    <option>📱 9:16</option>
                                    <option>🔲 1:1</option>
                                </select>
                                <ChevronDown className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-muted-foreground">图片尺寸</label>
                            <div className="relative">
                                <select className="w-full h-11 pl-4 pr-10 appearance-none bg-secondary/50 border border-border/50 rounded-xl text-sm focus:ring-2 focus:ring-primary/50 outline-none">
                                    <option>2K High Quality</option>
                                    <option>1080p Standard</option>
                                </select>
                                <ChevronDown className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                            </div>
                        </div>
                    </div>

                    {/* Top Selectors row 2 */}
                    <div className="grid grid-cols-3 gap-6 relative">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-muted-foreground">视频分辨率</label>
                            <div className="relative">
                                <select className="w-full h-11 pl-4 pr-10 appearance-none bg-secondary/50 border border-border/50 rounded-xl text-sm focus:ring-2 focus:ring-primary/50 outline-none">
                                    <option>720p HD</option>
                                    <option>1080p FHD</option>
                                </select>
                                <ChevronDown className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-muted-foreground">视频模型</label>
                            <div className="relative">
                                <select className="w-full h-11 pl-4 pr-10 appearance-none bg-secondary/50 border border-border/50 rounded-xl text-sm focus:ring-2 focus:ring-primary/50 outline-none">
                                    <option>Kling 03</option>
                                    <option>Runway Gen-3</option>
                                    <option>Sora (Beta)</option>
                                </select>
                                <ChevronDown className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-muted-foreground">生成音频</label>
                            <div className="w-full h-11 px-4 bg-secondary/50 border border-border/50 rounded-xl flex items-center justify-between">
                                <span className="text-sm">Auto</span>
                                <button
                                    onClick={() => setAudioEnabled(!audioEnabled)}
                                    className={`w-10 h-6 rounded-full p-1 transition-colors flex items-center ${audioEnabled ? 'bg-primary' : 'bg-muted-foreground/30'}`}
                                >
                                    <div className={`w-4 h-4 rounded-full bg-background transition-transform shadow-sm ${audioEnabled ? 'translate-x-4' : 'translate-x-0'}`} />
                                </button>
                            </div>
                        </div>
                        <div className="absolute -bottom-6 right-0 text-xs text-muted-foreground">
                            当前设置，预计 ✦ 11/s
                        </div>
                    </div>

                    {/* Workflow */}
                    <div className="space-y-3 pt-4">
                        <h4 className="text-sm font-medium">生成工作流</h4>
                        <div className="grid grid-cols-2 gap-4">
                            <div
                                onClick={() => setWorkflow('direct')}
                                className={`p-4 border rounded-2xl cursor-pointer transition-all ${workflow === 'direct' ? 'border-primary ring-1 ring-primary/20 bg-primary/5' : 'border-border/50 hover:border-primary/50 bg-secondary/20'}`}
                            >
                                <div className="flex items-center gap-3 mb-1">
                                    <Monitor className={`w-5 h-5 ${workflow === 'direct' ? 'text-primary' : 'text-muted-foreground'}`} />
                                    <span className={`font-semibold text-sm ${workflow === 'direct' ? 'text-primary' : 'text-foreground'}`}>多参直出视频</span>
                                </div>
                                <p className="text-xs text-muted-foreground pl-8">根据角色/场景参考图，直接文生视频，无需先出分镜</p>
                            </div>
                            <div
                                onClick={() => setWorkflow('storyboard')}
                                className={`p-4 border rounded-2xl cursor-pointer transition-all ${workflow === 'storyboard' ? 'border-primary ring-1 ring-primary/20 bg-primary/5' : 'border-border/50 hover:border-primary/50 bg-secondary/20'}`}
                            >
                                <div className="flex items-center gap-3 mb-1">
                                    <div className="grid grid-cols-2 gap-0.5">
                                        <div className={`w-2 h-2 rounded-sm ${workflow === 'storyboard' ? 'bg-primary' : 'bg-muted-foreground'}`} />
                                        <div className={`w-2 h-2 rounded-sm ${workflow === 'storyboard' ? 'bg-primary' : 'bg-muted-foreground'}`} />
                                        <div className={`w-2 h-2 rounded-sm ${workflow === 'storyboard' ? 'bg-primary' : 'bg-muted-foreground'}`} />
                                        <div className={`w-2 h-2 rounded-sm ${workflow === 'storyboard' ? 'bg-primary' : 'bg-muted-foreground'}`} />
                                    </div>
                                    <span className={`font-semibold text-sm ${workflow === 'storyboard' ? 'text-primary' : 'text-foreground'}`}>多宫格分镜生视频</span>
                                </div>
                                <p className="text-xs text-muted-foreground pl-8">先生成多宫格分镜图，再以分镜图为参考生成视频</p>
                            </div>
                        </div>
                    </div>

                    {/* Visual Styles */}
                    <div className="space-y-3">
                        <h4 className="text-sm font-medium">视觉风格</h4>
                        <div className="grid grid-cols-4 gap-4">
                            {styles.map(s => (
                                <div
                                    key={s.id}
                                    onClick={() => setStyle(s.id)}
                                    className={`relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer group transition-all duration-300 ${style === s.id ? 'ring-2 ring-primary ring-offset-2 ring-offset-background scale-[0.98]' : 'hover:scale-[1.02] hover:shadow-lg'}`}
                                >
                                    <img src={s.image} alt={s.name} className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-3">
                                        <span className="text-white text-xs font-semibold">{s.name}</span>
                                    </div>
                                    {s.hot && (
                                        <div className="absolute top-2 right-2 bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold shadow-md flex items-center gap-1">
                                            🔥 热门
                                        </div>
                                    )}
                                    {style === s.id && (
                                        <div className="absolute top-2 left-2 bg-primary text-primary-foreground rounded-full p-0.5 shadow-md">
                                            <CheckCircle2 className="w-4 h-4" />
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                        <div className="flex justify-center pt-2">
                            <button className="text-xs text-muted-foreground flex items-center gap-1 hover:text-foreground transition-colors">
                                展开更多 <ChevronDown className="w-3 h-3" />
                            </button>
                        </div>
                    </div>
                </div>

                <DialogFooter className="mt-8">
                    <Button onClick={() => {
                        onConfirm();
                        onOpenChange(false);
                    }} className="w-full sm:w-auto min-w-[160px] rounded-full h-11 px-8 shadow-md">
                        <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        确定
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
