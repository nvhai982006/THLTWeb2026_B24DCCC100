import useLocalModel from './useLocalModel';
import { Workout } from '@/pages/th08/types';

export default () => {
    return useLocalModel<Workout>('workout');
};
