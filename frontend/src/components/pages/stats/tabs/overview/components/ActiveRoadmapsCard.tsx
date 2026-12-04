import React from 'react';
import { Compass, ChevronRight, Layers, CheckCircle2 } from 'lucide-react';
import { TaskMap } from '../../../../../../types';
import { getMapSlug } from '../../../../../../utils/slugs';

interface ActiveRoadmapsCardProps {
    taskMaps: TaskMap[];
