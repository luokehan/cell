import React, { useState, useMemo } from 'react';
import { ModuleType, Chapter, KnowledgePoint, MindMapNode } from './types';
import { PLANT_CHAPTERS, ANIMAL_CHAPTERS, MIND_MAP_DATA } from './constants';

// --- Components ---

// 1. The "Island" Header with Stats
const Header = ({ totalPoints, highImportanceCount }: { totalPoints: number, highImportanceCount: number }) => (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4 bg-black/20 backdrop-blur-2xl border-b border-white/5 flex justify-between items-center">
        <div>
            <h1 className="text-2xl font-bold tracking-tight vibrant-gradient-text">
                CellOS<span className="text-white">26</span>
            </h1>
            <p className="text-xs text-ios-gray font-medium tracking-wider uppercase">细胞工程期末复习 · 共{totalPoints}个知识点 · {highImportanceCount}个重点</p>
        </div>
        <div className="flex items-center gap-3">
            <div className="text-right">
                <div className="text-xs text-ios-gray">MIT突击模式</div>
                <div className="text-sm font-bold text-ios-blue">{new Date().toLocaleDateString('zh-CN')}</div>
            </div>
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-ios-blue via-ios-purple to-ios-pink animate-pulse shadow-[0_0_15px_rgba(191,90,242,0.5)]" />
        </div>
    </header>
);

// 2. Segmented Control Navigation
const SegmentedControl = ({ active, onChange }: { active: ModuleType, onChange: (t: ModuleType) => void }) => {
    return (
        <div className="mx-auto max-w-md mt-24 mb-6 p-1 bg-[#1c1c1e]/80 backdrop-blur-md border border-white/10 rounded-full flex relative shadow-2xl">
            {/* Slider Background */}
            <div 
                className={`absolute top-1 bottom-1 w-1/3 rounded-full bg-gradient-to-r from-ios-blue to-ios-indigo shadow-[0_4px_12px_rgba(10,132,255,0.4)] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                    active === ModuleType.MINDMAP ? 'left-1' : active === ModuleType.PLANT ? 'left-[34%]' : 'left-[65.5%]'
                }`}
            />
            
            <button 
                onClick={() => onChange(ModuleType.MINDMAP)}
                className={`flex-1 relative z-10 py-2 text-sm font-bold transition-colors duration-200 ${active === ModuleType.MINDMAP ? 'text-white' : 'text-gray-400 hover:text-white'}`}
            >
                🗺️ 总览
            </button>
            <button 
                onClick={() => onChange(ModuleType.PLANT)}
                className={`flex-1 relative z-10 py-2 text-sm font-bold transition-colors duration-200 ${active === ModuleType.PLANT ? 'text-white' : 'text-gray-400 hover:text-white'}`}
            >
                🌱 植物
            </button>
            <button 
                onClick={() => onChange(ModuleType.ANIMAL)}
                className={`flex-1 relative z-10 py-2 text-sm font-bold transition-colors duration-200 ${active === ModuleType.ANIMAL ? 'text-white' : 'text-gray-400 hover:text-white'}`}
            >
                🧬 动物
            </button>
        </div>
    );
};

// 2.5. Search and Filter Bar
const SearchFilterBar = ({ 
    searchQuery, 
    setSearchQuery, 
    importanceFilter, 
    setImportanceFilter,
    showHighOnly,
    setShowHighOnly
}: { 
    searchQuery: string, 
    setSearchQuery: (q: string) => void,
    importanceFilter: string,
    setImportanceFilter: (f: string) => void,
    showHighOnly: boolean,
    setShowHighOnly: (v: boolean) => void
}) => {
    return (
        <div className="mx-auto max-w-5xl mb-6 space-y-3">
            {/* Search Bar */}
            <div className="relative">
                <input
                    type="text"
                    placeholder="🔍 搜索知识点、标签或内容..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-6 py-3 pl-12 bg-[#1c1c1e]/60 backdrop-blur-md border border-white/10 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-ios-blue/50 focus:ring-2 focus:ring-ios-blue/20 transition-all"
                />
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>
                {searchQuery && (
                    <button 
                        onClick={() => setSearchQuery('')}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                )}
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-3 flex-wrap">
                <span className="text-sm text-gray-400 font-medium">筛选：</span>
                <button
                    onClick={() => setShowHighOnly(!showHighOnly)}
                    className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                        showHighOnly 
                            ? 'bg-ios-red/30 text-white border-2 border-ios-red shadow-[0_0_15px_rgba(255,69,58,0.3)]' 
                            : 'bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10'
                    }`}
                >
                    <span className="inline-block w-2 h-2 rounded-full bg-ios-red mr-2 animate-pulse" />
                    仅显示重点
                </button>
                
                {['必考', '技术', '应用', '诺奖技术'].map(tag => (
                    <button
                        key={tag}
                        onClick={() => setImportanceFilter(importanceFilter === tag ? '' : tag)}
                        className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                            importanceFilter === tag 
                                ? 'bg-ios-purple/30 text-white border-2 border-ios-purple shadow-[0_0_15px_rgba(191,90,242,0.3)]' 
                                : 'bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10'
                        }`}
                    >
                        {tag}
                    </button>
                ))}
                
                {(showHighOnly || importanceFilter || searchQuery) && (
                    <button
                        onClick={() => {
                            setShowHighOnly(false);
                            setImportanceFilter('');
                            setSearchQuery('');
                        }}
                        className="px-4 py-2 rounded-full text-xs font-bold text-ios-red border border-ios-red/30 hover:bg-ios-red/10 transition-all"
                    >
                        清除筛选
                    </button>
                )}
            </div>
        </div>
    );
};

// 3. Card Component for Knowledge Points (Enhanced)
const KnowledgeCard = ({ point, searchQuery }: { point: KnowledgePoint, searchQuery?: string }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    // Dynamic gradients based on importance
    const borderGradient = 
        point.importance === 'High' ? 'from-ios-red/50 to-ios-orange/50' : 
        point.importance === 'Medium' ? 'from-ios-blue/50 to-ios-teal/50' : 'from-ios-gray/50 to-ios-gray/30';

    const glowColor = point.importance === 'High' ? 'bg-ios-red/20' : 'bg-ios-blue/20';

    // Highlight search query
    const highlightText = (text: string) => {
        if (!searchQuery || searchQuery.length < 2) return text;
        const parts = text.split(new RegExp(`(${searchQuery})`, 'gi'));
        return parts.map((part, i) => 
            part.toLowerCase() === searchQuery.toLowerCase() ? 
                <mark key={i} className="bg-ios-yellow/30 text-white px-1 rounded">{part}</mark> : part
        );
    };

    return (
        <div 
            onClick={() => setIsExpanded(!isExpanded)}
            className={`group relative overflow-hidden glass-panel rounded-[32px] p-6 mb-4 transition-all duration-500 hover:scale-[1.01] cursor-pointer border-t border-l ${
                point.importance === 'High' ? 'border-ios-red/30 hover:border-ios-red/50' : 'border-white/10 hover:border-white/20'
            } shadow-lg`}
        >
            {/* Colorful Glow Effect */}
            <div className={`absolute -top-20 -right-20 w-48 h-48 rounded-full blur-[80px] transition-all duration-700 ${glowColor} group-hover:bg-opacity-40`} />

            <div className="flex justify-between items-start mb-3 relative z-10">
                <div className="flex gap-2 flex-wrap">
                    {point.tags.map((tag, i) => {
                        // Cycle through vibrant colors for tags
                        const colors = ['bg-ios-blue', 'bg-ios-purple', 'bg-ios-pink', 'bg-ios-orange', 'bg-ios-green'];
                        const color = colors[i % colors.length];
                        return (
                            <span key={tag} className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${color}/20 text-white border border-white/10 backdrop-blur-sm shadow-sm`}>
                                <span className={`bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70`}>{tag}</span>
                            </span>
                        );
                    })}
                </div>
                <div className="flex items-center gap-2">
                    {point.importance === 'High' && (
                        <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-ios-red/20 border border-ios-red/30">
                            <div className="w-2 h-2 rounded-full bg-ios-red shadow-[0_0_10px_#FF453A] animate-pulse" />
                            <span className="text-[9px] font-bold text-ios-red uppercase">重点</span>
                        </div>
                    )}
                    <div className={`text-xs px-2 py-1 rounded-full ${
                        isExpanded ? 'bg-ios-blue/20 text-ios-blue' : 'bg-white/5 text-gray-500'
                    }`}>
                        {isExpanded ? '收起' : '展开'}
                    </div>
                </div>
            </div>

            <h3 className="text-xl font-bold text-white mb-3 relative z-10 tracking-tight">
                {highlightText(point.title)}
            </h3>
            
            <div className={`relative z-10 overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${isExpanded ? 'max-h-[800px] opacity-100' : 'max-h-16 opacity-70'}`}>
                <ul className="space-y-3">
                    {point.content.map((line, idx) => (
                        <li key={idx} className="text-[15px] text-gray-300 leading-relaxed flex items-start gap-3">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gradient-to-br from-ios-teal to-ios-blue flex-shrink-0 shadow-[0_0_5px_rgba(100,210,255,0.5)]"/>
                            <span>{highlightText(line)}</span>
                        </li>
                    ))}
                </ul>
                {!isExpanded && <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#1c1c1e] via-[#1c1c1e]/80 to-transparent pointer-events-none" />}
            </div>
            
            <div className="mt-4 flex justify-center relative z-10">
                 <div className={`h-1 rounded-full bg-gradient-to-r from-white/10 via-white/30 to-white/10 transition-all duration-300 ${isExpanded ? 'w-24' : 'w-12'}`} />
            </div>
        </div>
    );
};

// 4. Mind Map Visualization (Tree structure)
const MindMapNodeView = ({ node, depth = 0 }: { node: MindMapNode, depth?: number }) => {
    const colorMap = ['bg-ios-blue', 'bg-ios-purple', 'bg-ios-pink', 'bg-ios-orange', 'bg-ios-green'];
    const color = colorMap[depth % colorMap.length];

    return (
        <div className="relative group">
            <div 
                className="glass-panel inline-flex items-center px-5 py-3 rounded-2xl border border-white/10 mb-4 relative z-10 hover:bg-white/5 transition-colors duration-300"
                style={{ marginLeft: `${depth * 32}px` }}
            >
                <div className={`w-3 h-3 rounded-full mr-3 ${color} shadow-[0_0_10px_currentColor]`} />
                <span className="text-base font-medium text-white">{node.label}</span>
            </div>
            
            {/* Connecting Lines */}
            {depth > 0 && (
                 <div 
                    className="absolute w-8 h-px bg-gradient-to-r from-white/5 to-white/20 -left-8 top-6"
                    style={{ left: `${(depth * 32) - 32}px` }}
                 />
            )}
            {depth > 0 && (
                 <div 
                    className="absolute w-px bg-gradient-to-b from-white/5 to-white/20"
                    style={{ 
                        left: `${(depth * 32) - 32}px`,
                        top: '-16px',
                        height: '40px'
                    }}
                 />
            )}

            {node.children && (
                <div className="flex flex-col">
                    {node.children.map(child => (
                        <MindMapNodeView key={child.id} node={child} depth={depth + 1} />
                    ))}
                </div>
            )}
        </div>
    );
};

// 5. Chapter List Component (Enhanced with Filtering)
const ChapterList = ({ 
    chapters, 
    searchQuery, 
    showHighOnly, 
    tagFilter 
}: { 
    chapters: Chapter[], 
    searchQuery: string,
    showHighOnly: boolean,
    tagFilter: string
}) => {
    const filteredChapters = useMemo(() => {
        return chapters.map(chapter => {
            const filteredPoints = chapter.points.filter(point => {
                // Importance filter
                if (showHighOnly && point.importance !== 'High') return false;
                
                // Tag filter
                if (tagFilter && !point.tags.some(tag => tag.includes(tagFilter))) return false;
                
                // Search filter
                if (searchQuery && searchQuery.length >= 2) {
                    const query = searchQuery.toLowerCase();
                    const matchTitle = point.title.toLowerCase().includes(query);
                    const matchTags = point.tags.some(tag => tag.toLowerCase().includes(query));
                    const matchContent = point.content.some(c => c.toLowerCase().includes(query));
                    if (!matchTitle && !matchTags && !matchContent) return false;
                }
                
                return true;
            });
            
            return { ...chapter, points: filteredPoints };
        }).filter(chapter => chapter.points.length > 0);
    }, [chapters, searchQuery, showHighOnly, tagFilter]);

    if (filteredChapters.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-32 animate-[fadeIn_0.6s_ease-out]">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-2xl font-bold text-white mb-2">未找到匹配的知识点</h3>
                <p className="text-gray-400">尝试调整搜索条件或筛选器</p>
            </div>
        );
    }

    return (
        <div className="space-y-10 pb-32 animate-[fadeIn_0.6s_ease-out]">
            {filteredChapters.map((chapter, i) => {
                const originalIndex = chapters.findIndex(c => c.id === chapter.id);
                return (
                    <div key={chapter.id}>
                        <h2 className="text-3xl font-bold text-white mb-6 pl-2 flex items-center gap-4 sticky top-24 bg-black/60 backdrop-blur-md py-3 -mx-2 px-2 rounded-2xl border border-white/5 z-10">
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">
                                {originalIndex + 1}. {chapter.title}
                            </span>
                            <span className="px-3 py-1 rounded-full bg-ios-blue/20 text-ios-blue text-xs font-bold border border-ios-blue/30">
                                {chapter.points.length} 个知识点
                            </span>
                            <div className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {chapter.points.map((point, idx) => (
                                <KnowledgeCard key={idx} point={point} searchQuery={searchQuery} />
                            ))}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

// --- Main App ---

const App: React.FC = () => {
    const [activeModule, setActiveModule] = useState<ModuleType>(ModuleType.MINDMAP);
    const [searchQuery, setSearchQuery] = useState('');
    const [importanceFilter, setImportanceFilter] = useState('');
    const [showHighOnly, setShowHighOnly] = useState(false);

    // Calculate statistics
    const stats = useMemo(() => {
        const allPoints = [...PLANT_CHAPTERS, ...ANIMAL_CHAPTERS].flatMap(ch => ch.points);
        return {
            total: allPoints.length,
            highImportance: allPoints.filter(p => p.importance === 'High').length
        };
    }, []);

    // Reset filters when changing modules
    const handleModuleChange = (module: ModuleType) => {
        setActiveModule(module);
        if (module === ModuleType.MINDMAP) {
            setSearchQuery('');
            setImportanceFilter('');
            setShowHighOnly(false);
        }
    };

    return (
        <div className="min-h-screen bg-black text-white selection:bg-ios-pink/30">
            {/* Vibrant Moving Backgrounds */}
            <div className="fixed top-0 left-0 w-full h-screen overflow-hidden pointer-events-none">
                <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-ios-blue/15 rounded-full blur-[150px] animate-[pulse_8s_infinite]" />
                <div className="absolute top-[20%] right-[-10%] w-[50%] h-[50%] bg-ios-purple/15 rounded-full blur-[150px] animate-[pulse_10s_infinite_reverse]" />
                <div className="absolute bottom-[-20%] left-[20%] w-[60%] h-[60%] bg-ios-pink/10 rounded-full blur-[150px] animate-[pulse_12s_infinite]" />
            </div>

            <Header totalPoints={stats.total} highImportanceCount={stats.highImportance} />

            <main className="relative z-10 container mx-auto px-4 md:px-6 max-w-5xl pt-4">
                <SegmentedControl active={activeModule} onChange={handleModuleChange} />

                {/* Search and Filter Bar - Only show in PLANT and ANIMAL modes */}
                {activeModule !== ModuleType.MINDMAP && (
                    <SearchFilterBar 
                        searchQuery={searchQuery}
                        setSearchQuery={setSearchQuery}
                        importanceFilter={importanceFilter}
                        setImportanceFilter={setImportanceFilter}
                        showHighOnly={showHighOnly}
                        setShowHighOnly={setShowHighOnly}
                    />
                )}

                {activeModule === ModuleType.MINDMAP && (
                    <div className="glass-panel rounded-[48px] p-10 min-h-[60vh] flex flex-col items-start justify-center animate-[fadeIn_0.5s_ease-out] border border-white/10 shadow-2xl relative overflow-hidden">
                        {/* Decorative background within card */}
                        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-ios-teal/10 to-ios-indigo/10 blur-3xl rounded-full pointer-events-none" />
                        
                        <div className="w-full mb-10 border-b border-white/10 pb-6 relative z-10">
                            <h2 className="text-4xl font-bold vibrant-gradient-text mb-2">
                                知识图谱
                            </h2>
                            <p className="text-gray-400 text-lg">细胞工程知识结构全览 · 植物9章 + 动物7章</p>
                        </div>
                        <div className="w-full overflow-x-auto pb-6 relative z-10 no-scrollbar">
                             <MindMapNodeView node={MIND_MAP_DATA} />
                        </div>
                        
                        {/* Quick Stats */}
                        <div className="w-full mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
                            <div className="glass-panel rounded-2xl p-4 border border-white/10">
                                <div className="text-3xl font-bold text-ios-blue mb-1">{stats.total}</div>
                                <div className="text-xs text-gray-400 uppercase tracking-wide">总知识点</div>
                            </div>
                            <div className="glass-panel rounded-2xl p-4 border border-ios-red/30">
                                <div className="text-3xl font-bold text-ios-red mb-1">{stats.highImportance}</div>
                                <div className="text-xs text-gray-400 uppercase tracking-wide">重点知识</div>
                            </div>
                            <div className="glass-panel rounded-2xl p-4 border border-white/10">
                                <div className="text-3xl font-bold text-ios-green mb-1">{PLANT_CHAPTERS.length}</div>
                                <div className="text-xs text-gray-400 uppercase tracking-wide">植物章节</div>
                            </div>
                            <div className="glass-panel rounded-2xl p-4 border border-white/10">
                                <div className="text-3xl font-bold text-ios-purple mb-1">{ANIMAL_CHAPTERS.length}</div>
                                <div className="text-xs text-gray-400 uppercase tracking-wide">动物章节</div>
                            </div>
                        </div>
                    </div>
                )}

                {activeModule === ModuleType.PLANT && (
                    <ChapterList 
                        chapters={PLANT_CHAPTERS} 
                        searchQuery={searchQuery}
                        showHighOnly={showHighOnly}
                        tagFilter={importanceFilter}
                    />
                )}

                {activeModule === ModuleType.ANIMAL && (
                    <ChapterList 
                        chapters={ANIMAL_CHAPTERS}
                        searchQuery={searchQuery}
                        showHighOnly={showHighOnly}
                        tagFilter={importanceFilter}
                    />
                )}
            </main>
        </div>
    );
};

export default App;