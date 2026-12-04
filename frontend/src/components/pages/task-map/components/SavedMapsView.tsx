                                        <span className="text-emerald-600">{map.connections.length} links</span>
                                        <span className="text-[#717699] text-[11px]">{map.updatedAt}</span>
                                    </div>

                                    {/* 3-Dot Action Menu for List View */}
                                    <div className="relative">
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setActiveMenuMapId((prev) => (prev === map.id ? null : map.id));
                                            }}
                                            className="p-1.5 rounded-xl neu-button text-[#717699] hover:text-[#1a1c35] transition-all hover:scale-105"
                                            title="Map options"
                                        >
                                            <MoreVertical className="w-4 h-4" />
                                        </button>

                                        {activeMenuMapId === map.id && (
                                            <div
                                                onClick={(e) => e.stopPropagation()}
                                                className="absolute right-0 top-9 z-30 w-44 p-1.5 rounded-2xl neu-card bg-[#E0E5EC] border border-white/80 shadow-xl animate-in fade-in zoom-in-95 duration-150 space-y-1"
                                            >
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setActiveMenuMapId(null);
                                                        setEditingMap(map);
                                                    }}
                                                    className="w-full px-3 py-2 rounded-xl text-left text-xs font-bold text-[#1a1c35] hover:bg-slate-200/60 flex items-center space-x-2 transition-colors"
                                                >
                                                    <Edit3 className="w-3.5 h-3.5 text-[#549acb]" />
                                                    <span>Edit Details</span>
                                                </button>

                                                {onUpdateMap && (
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            setActiveMenuMapId(null);
                                                            onUpdateMap({ ...map, isPrimary: !map.isPrimary });
                                                        }}
                                                        className="w-full px-3 py-2 rounded-xl text-left text-xs font-bold text-[#1a1c35] hover:bg-slate-200/60 flex items-center space-x-2 transition-colors"
                                                    >
                                                        <Star className={`w-3.5 h-3.5 ${map.isPrimary ? 'text-amber-500 fill-amber-500' : 'text-[#717699]'}`} />
                                                        <span>{map.isPrimary ? 'Remove Primary' : 'Set as Primary'}</span>
                                                    </button>
                                                )}

                                                {onDeleteMap && (
                                                    <div className="pt-1 border-t border-slate-300/60">
                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                setActiveMenuMapId(null);
                                                                if (confirm(`Delete roadmap "${map.name}"?`)) {
                                                                    onDeleteMap(map.id);
                                                                }
                                                            }}
                                                            className="w-full px-3 py-2 rounded-xl text-left text-xs font-bold text-rose-600 hover:bg-rose-50 flex items-center space-x-2 transition-colors"
                                                        >
                                                            <Trash2 className="w-3.5 h-3.5 text-rose-500" />
                                                            <span>Delete Map</span>
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Edit Map Modal */}
            {editingMap && (
                <EditMapModal
                    isOpen={!!editingMap}
                    onClose={() => setEditingMap(null)}
                    map={editingMap}
                    onUpdateMap={(updated) => {
                        if (onUpdateMap) onUpdateMap(updated);
                        setEditingMap(null);
                    }}
                />
            )}

            {/* Bottom Tip Pill */}
            <div className="w-full flex justify-center pt-2">
                <div className="neu-inset px-6 py-3 rounded-full text-xs font-bold text-[#549acb] flex items-center space-x-2 border border-sky-200/50 bg-sky-50/40">
                    <Lightbulb className="w-4 h-4 text-amber-500 shrink-0" />
                    <span>Completed sub-tasks dynamically advance the progress % and status rings across all Task Maps in real time.</span>
                </div>
            </div>
        </div>
    );
};
