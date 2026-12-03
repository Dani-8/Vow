import React from 'react';
import { Network, CheckSquare, GitFork, AlertTriangle } from 'lucide-react';
import { TaskMap } from '../../../../../types';

interface TaskMapStatsBarProps {
    maps: TaskMap[];
}

export const TaskMapStatsBar: React.FC<TaskMapStatsBarProps> = ({ maps }) => {
    const totalMaps = maps.length;
    const totalTasks = maps.reduce((acc, m) => acc + m.nodes.length, 0);
    const totalConnections = maps.reduce((acc, m) => acc + m.connections.length, 0);
    const totalCriticalPaths = maps.reduce(
        (acc, m) => acc + m.connections.filter((c) => c.isCritical).length,
        0
    );

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="neu-card p-4 flex items-center space-x-3.5">
                <div className="w-10 h-10 rounded-2xl neu-inset flex items-center justify-center text-purple-600 bg-purple-50/50 shrink-0">
                    <Network className="w-5 h-5" />
                </div>
                <div>
                    <span className="text-[10px] font-extrabold text-[#717699] uppercase block">
                        Total Maps
                    </span>
                    <span className="text-xl font-black text-purple-600">{totalMaps}</span>
                </div>
            </div>

            <div className="neu-card p-4 flex items-center space-x-3.5">
                <div className="w-10 h-10 rounded-2xl neu-inset flex items-center justify-center text-[#549acb] bg-sky-50/50 shrink-0">
                    <CheckSquare className="w-5 h-5" />
                </div>
                <div>
                    <span className="text-[10px] font-extrabold text-[#717699] uppercase block">
                        Total Nodes
                    </span>
                    <span className="text-xl font-black text-[#1a1c35]">{totalTasks}</span>
                </div>
            </div>

            <div className="neu-card p-4 flex items-center space-x-3.5">
                <div className="w-10 h-10 rounded-2xl neu-inset flex items-center justify-center text-emerald-600 bg-emerald-50/50 shrink-0">
                    <GitFork className="w-5 h-5" />
                </div>
                <div>
                    <span className="text-[10px] font-extrabold text-[#717699] uppercase block">
                        Total Connections
                    </span>
                    <span className="text-xl font-black text-emerald-600">{totalConnections}</span>
                </div>
            </div>

            <div className="neu-card p-4 flex items-center space-x-3.5">
                <div className="w-10 h-10 rounded-2xl neu-inset flex items-center justify-center text-rose-500 bg-rose-50/50 shrink-0">
                    <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                    <span className="text-[10px] font-extrabold text-[#717699] uppercase block">
                        Critical Paths
                    </span>
                    <span className="text-xl font-black text-rose-600">{totalCriticalPaths}</span>
                </div>
            </div>
        </div>
    );
};
