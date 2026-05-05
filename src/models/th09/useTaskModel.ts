import { useState, useEffect } from 'react';
import { message } from 'antd';
import { Task, TaskStatus } from '@/pages/th09/types';

const LS_KEY = 'th09_tasks';

const uuidv4 = () => Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);

export const useTaskModel = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    
    // Load data from localStorage on mount
    useEffect(() => {
        try {
            const data = localStorage.getItem(LS_KEY);
            if (data) {
                setTasks(JSON.parse(data));
            }
        } catch (error) {
            console.error("Failed to load tasks", error);
        }
    }, []);

    const saveTasks = (newTasks: Task[]) => {
        setTasks(newTasks);
        localStorage.setItem(LS_KEY, JSON.stringify(newTasks));
    };

    const addTask = (taskData: Omit<Task, '_id'>) => {
        const newTask: Task = { ...taskData, _id: uuidv4() };
        const newTasks = [newTask, ...tasks];
        saveTasks(newTasks);
        message.success('Thêm công việc thành công!');
    };

    const updateTask = (id: string, updateData: Partial<Task>) => {
        const newTasks = tasks.map(t => t._id === id ? { ...t, ...updateData } : t);
        saveTasks(newTasks);
        message.success('Cập nhật công việc thành công!');
    };

    const deleteTask = (id: string) => {
        const newTasks = tasks.filter(t => t._id !== id);
        saveTasks(newTasks);
        message.success('Xóa công việc thành công!');
    };

    const moveTask = (id: string, newStatus: TaskStatus) => {
        const newTasks = tasks.map(t => t._id === id ? { ...t, status: newStatus } : t);
        saveTasks(newTasks);
        // Do not show success message for drag and drop to avoid spam
    };

    const stats = {
        total: tasks.length,
        completed: tasks.filter(t => t.status === 'Done').length,
        overdue: tasks.filter(t => {
            if (t.status === 'Done') return false;
            return new Date(t.deadline).getTime() < new Date().getTime();
        }).length
    };

    return {
        tasks,
        addTask,
        updateTask,
        deleteTask,
        moveTask,
        stats
    };
};
