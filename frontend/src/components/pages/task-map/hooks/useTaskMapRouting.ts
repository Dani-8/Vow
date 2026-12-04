import { useNavigate, useLocation } from 'react-router-dom';
import { TaskMap } from '../../../../types';
import { findMapBySlugParam, getMapSlug } from '../../../../utils/slugs';

export function useTaskMapRouting(maps: TaskMap[]) {
    const navigate = useNavigate();
    const location = useLocation();

    const match = location.pathname.match(/^\/app\/map\/(.+)$/);
    const activeMapSlugParam = match ? decodeURIComponent(match[1]) : null;
    const activeMap = findMapBySlugParam(maps, activeMapSlugParam);

    const navigateToMap = (map: TaskMap) => {
        const slug = getMapSlug(map);
        navigate(`/app/map/${encodeURIComponent(slug)}`);
    };

    const navigateToMapById = (mapId: string) => {
        const target = maps.find((m) => m.id === mapId);
        if (target) {
            navigateToMap(target);
        } else {
            navigate(`/app/map/${mapId}`);
        }
    };

    const navigateToMapsList = () => {
        navigate('/app/map');
    };

    return {
        activeMapSlugParam,
        activeMap,
        navigateToMap,
        navigateToMapById,
        navigateToMapsList,
    };
}
