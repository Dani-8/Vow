import React, { useState, useEffect } from 'react';
import { Task, Challenge } from '../../../types';
import { useVaultItems } from './hooks/useVaultItems';
import { LockedVaultCard } from './components/LockedVaultCard';
import { VaultControlsBar } from './components/VaultControlsBar';
import { VaultEmptyState } from './components/VaultEmptyState';