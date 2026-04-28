import useLocalModel from './useLocalModel';
import { Exercise } from '@/pages/th08/types';

export default () => {
    return useLocalModel<Exercise>('exercise');
};
