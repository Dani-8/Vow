import { useNavigate, useLocation } from 'react-router-dom';
import { TaskMap } from '../../../../types';
import { findMapBySlugParam, getMapSlug } from '../../../../utils/slugs';

export function useTaskMapRouting(maps: TaskMap[]) {
  const navigate = useNavigate();
  const location = useLocation();

  const match = location.pathname.match(/^\/app\/map\/(.+)$/);
