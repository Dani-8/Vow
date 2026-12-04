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
