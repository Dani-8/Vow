import React, { useState, useEffect } from 'react';
import { Task, TaskMap, TaskMapNode, MapAccentColor } from '../../../types';
import { getNodeDynamicStatusAndProgress } from '../../../utils/subtaskStorage';

import { CanvasHeader } from './components/canvas/CanvasHeader';
import { CanvasFooter } from './components/canvas/CanvasFooter';
import { CanvasEmptyState } from './components/canvas/CanvasEmptyState';
import { TaskNodeCard } from './components/canvas/TaskNodeCard';
import { CanvasConnectionsOverlay } from './components/canvas/CanvasConnectionsOverlay';

import { useCanvasViewport } from './components/canvas/hooks/useCanvasViewport';
import { useCanvasNodes } from './components/canvas/hooks/useCanvasNodes';
import { useCanvasConnections } from './components/canvas/hooks/useCanvasConnections';
import { useCanvasAutoLayout } from './components/canvas/hooks/useCanvasAutoLayout';

import { AddTasksToMapModal } from './modals/AddTasksToMapModal';
import { AddConnectionModal } from './modals/AddConnectionModal';
import { CreateMapModal } from './modals/CreateMapModal';
