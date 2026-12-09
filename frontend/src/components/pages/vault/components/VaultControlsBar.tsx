import React from 'react';
import {
    Search,
    HelpCircle,
    LayoutGrid,
    List,
    Lock,
    ArrowRightLeft,
} from 'lucide-react';
import { ViewMode } from '../../../../hooks/usePersistedViewMode';
import { VaultFilter } from '../hooks/useVaultItems';

interface VaultControlsBarProps {
    activeFilter: VaultFilter;
    onFilterChange: (filter: VaultFilter) => void;
    counts: {
        all: number;
        tasks: number;
        challenges: number;
    };