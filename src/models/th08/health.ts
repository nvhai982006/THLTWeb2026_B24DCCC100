import useLocalModel from './useLocalModel';
import { HealthMetric } from '@/pages/th08/types';

export default () => {
    return useLocalModel<HealthMetric>('health');
};
