                            if (isPanMode || e.button === 1) {
                                e.preventDefault();
                                const startX = e.clientX - panOffset.x;
                                const startY = e.clientY - panOffset.y;

                                const handleMouseMove = (moveEvent: MouseEvent) => {
                                    setPanOffset({
                                        x: moveEvent.clientX - startX,
                                        y: moveEvent.clientY - startY,
                                    });
                                };

                                const handleMouseUp = () => {
                                    window.removeEventListener('mousemove', handleMouseMove);
                                    window.removeEventListener('mouseup', handleMouseUp);
                                };

                                window.addEventListener('mousemove', handleMouseMove);
                                window.addEventListener('mouseup', handleMouseUp);
                            }
                        }}
                        style={{
                            transform: `translate(${panOffset.x}px, ${panOffset.y}px) scale(${zoom})`,
                            transformOrigin: 'top left',
                        }}
                        className={`relative w-full h-full min-h-[600px] transition-transform duration-75 ${isPanMode ? 'cursor-grab active:cursor-grabbing' : ''
                            }`}
                    >
                        {/* SVG Connections Overlay */}
                        <CanvasConnectionsOverlay
                            nodes={currentMap.nodes}
                            connections={currentMap.connections}
                            onSelectConnection={(connId) => {
                                if (confirm('Delete this connection?')) {
                                    onUpdateMap({
                                        ...currentMap,
                                        connections: currentMap.connections.filter((c) => c.id !== connId),
                                        updatedAt: 'Just now',
                                    });
                                }
                            }}
                        />

                        {/* Task Nodes Grid */}
                        {filteredNodes.map((node) => {
                            const dynamic = getNodeDynamicStatusAndProgress(node, tasks);
                            const mainTask = dynamic.task || taskMapById.get(node.taskId);
                            const dynamicNode: TaskMapNode = {
                                ...node,
                                customTitle: node.customTitle || dynamic.title,
                                customStatus: node.customStatus || dynamic.status,
                                customProgress: node.customStatus ? (node.customStatus === 'completed' ? 100 : node.customStatus === 'in_progress' ? 50 : 0) : dynamic.progress,
                            };

                            return (
                                <TaskNodeCard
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
