import useLocalModel from './useLocalModel';
import { Goal } from '@/pages/th08/types';

export default () => {
    return useLocalModel<Goal>('goal');
};
