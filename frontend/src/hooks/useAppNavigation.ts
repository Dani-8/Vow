import { useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ActiveView } from '../types';

export function useAppNavigation() {
    const navigate = useNavigate();
    const location = useLocation();
