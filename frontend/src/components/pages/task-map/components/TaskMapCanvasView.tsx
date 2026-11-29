                                    key={node.id}
                                    node={dynamicNode}
                                    task={mainTask}
                                    subTask={dynamic.subTask}
                                    isSelected={selectedNodeId === node.id}
                                    isMenuOpen={activeMenuNodeId === node.id}
                                    onToggleMenu={(isOpen) => setActiveMenuNodeId(isOpen ? node.id : null)}
                                    zoom={zoom}
                                    onSelect={() => setSelectedNodeId(node.id)}
                                    onPositionChange={handlePositionChange}
                                    onDeleteNode={handleDeleteNode}
                                    onStartConnect={(fromId) => {
                                        setConnectFromNodeId(fromId);
                                        setIsAddConnectionOpen(true);
                                    }}
                                    onStatusChange={handleNodeStatusChange}
                                />
                            );
                        })}
                    </div>
                )}

                {/* Footer Canvas Controls (Zoom, Pan, Minimap, Auto-Tidy) */}
                <CanvasFooter
                    zoom={zoom}
                    onZoomIn={() => setZoom((z) => Math.min(z + 0.15, 2))}
                    onZoomOut={() => setZoom((z) => Math.max(z - 0.15, 0.5))}
                    onResetZoom={() => {
                        setZoom(1);
                        setPanOffset({ x: 0, y: 0 });
                    }}
                    isPanMode={isPanMode}
                    onTogglePanMode={() => setIsPanMode(!isPanMode)}
                    onAutoLayout={handleAutoLayout}
                    nodes={currentMap.nodes}
                />
            </div>

            {/* Modals */}
            <AddTasksToMapModal
                isOpen={isAddTasksOpen}
                onClose={() => setIsAddTasksOpen(false)}
                tasks={tasks}
                existingNodeTaskIds={existingNodeTaskIds}
                onImportTasks={handleImportTasks}
            />

            <AddConnectionModal
                isOpen={isAddConnectionOpen}
                onClose={() => setIsAddConnectionOpen(false)}
                nodes={currentMap.nodes}
                initialFromNodeId={connectFromNodeId}
                onAddConnection={handleAddConnection}
            />

            <CreateMapModal
                isOpen={isCreateMapOpen}
                onClose={() => setIsCreateMapOpen(false)}
                onCreateMap={(name, description, color) => {
                    onCreateNewMap();
                }}
            />
        </div>
    );
};
