import { useState, useEffect } from 'react';
import { message } from 'antd';
import { type TFilter } from '@/components/Table/typing';
const uuidv4 = () => Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);

const useLocalModel = <T extends { _id: string }>(
    modelName: string,
    initCondition?: Partial<T>,
    initSort?: { [k in keyof T]?: 1 | -1 },
    initFilter?: TFilter<T>[]
) => {
    const LS_KEY = `th08_${modelName}`;

    const [danhSach, setDanhSach] = useState<T[]>([]);
    const [record, setRecord] = useState<T>();
    const [page, setPage] = useState<number>(1);
    const [limit, setLimit] = useState<number>(10);
    const [loading, setLoading] = useState<boolean>(false);
    const [filters, setFilters] = useState<TFilter<T>[]>(initFilter ?? []);
    const [condition, setCondition] = useState<{ [k in keyof T]?: any } | any>(initCondition);
    const [sort, setSort] = useState<{ [k in keyof T]?: 1 | -1 } | undefined>(initSort);
    const [edit, setEdit] = useState<boolean>(false);
    const [isView, setIsView] = useState<boolean>(true);
    const [visibleForm, setVisibleForm] = useState<boolean>(false);
    const [total, setTotal] = useState<number>(0);
    const [selectedIds, setSelectedIds] = useState<string[]>();
    const [formSubmiting, setFormSubmiting] = useState<boolean>(false);
    const [importHeaders, setImportHeaders] = useState<any[]>([]);

    const loadFromLS = (): T[] => {
        try {
            const data = localStorage.getItem(LS_KEY);
            return data ? JSON.parse(data) : [];
        } catch {
            return [];
        }
    };

    const saveToLS = (data: T[]) => {
        localStorage.setItem(LS_KEY, JSON.stringify(data));
    };

    const getModel = async (
        paramCondition?: Partial<T>,
        filterParams?: TFilter<T>[],
        sortParam?: { [k in keyof T]?: 1 | -1 },
        paramPage?: number,
        paramLimit?: number
    ): Promise<T[]> => {
        setLoading(true);
        try {
            await new Promise((res) => setTimeout(res, 200));

            let data = loadFromLS();

            const currentCond = { ...condition, ...paramCondition };
            if (currentCond) {
                Object.keys(currentCond).forEach((key) => {
                    if (currentCond[key] !== undefined && currentCond[key] !== null) {
                        data = data.filter((item: any) => item[key] === currentCond[key]);
                    }
                });
            }

            const currentFilters = [...(filters || []), ...(filterParams || [])];
            if (currentFilters && currentFilters.length > 0) {
                currentFilters.forEach((f) => {
                    if (f.active && f.values && f.values.length > 0) {
                        data = data.filter((item: any) => {
                            const itemVal = item[f.field as string]?.toString().toLowerCase() || '';
                            return f.values.some((v: any) => itemVal.includes(v.toString().toLowerCase()));
                        });
                    }
                });
            }

            setTotal(data.length);
            const currentPage = paramPage || page;
            const currentLimit = paramLimit || limit;
            const startIndex = (currentPage - 1) * currentLimit;
            const paginatedData = data.slice(startIndex, startIndex + currentLimit);

            setDanhSach(paginatedData);
            return paginatedData;
        } finally {
            setLoading(false);
        }
    };

    const postModel = async (
        payload: Partial<T>,
        getData?: any,
        closeModal?: boolean,
        messageText?: string
    ): Promise<T> => {
        setFormSubmiting(true);
        try {
            await new Promise((res) => setTimeout(res, 200));
            const data = loadFromLS();
            const newItem = { ...payload, _id: uuidv4() } as T;
            data.unshift(newItem);
            saveToLS(data);
            message.success(messageText ?? 'Thêm mới thành công');

            if (getData) getData();
            else getModel();
            if (closeModal !== false) setVisibleForm(false);

            return newItem;
        } finally {
            setFormSubmiting(false);
        }
    };

    const putModel = async (
        id: string | number,
        payload: Partial<T>,
        getData?: any,
        notGet?: boolean,
        closeModal?: boolean,
        messageText?: string
    ): Promise<T> => {
        setFormSubmiting(true);
        try {
            await new Promise((res) => setTimeout(res, 200));
            const data = loadFromLS();
            const idx = data.findIndex((item) => item._id === id);
            if (idx === -1) throw new Error('Not found');

            data[idx] = { ...data[idx], ...payload };
            saveToLS(data);
            message.success(messageText ?? 'Cập nhật thành công');

            if (getData) getData();
            else if (!notGet) getModel();
            if (closeModal !== false) setVisibleForm(false);

            return data[idx];
        } finally {
            setFormSubmiting(false);
        }
    };

    const deleteModel = async (id: string | number, getData?: () => void): Promise<any> => {
        setLoading(true);
        try {
            await new Promise((res) => setTimeout(res, 200));
            let data = loadFromLS();
            data = data.filter((item) => item._id !== id);
            saveToLS(data);
            message.success('Xóa thành công');

            const maxPage = Math.ceil((total - 1) / limit) || 1;
            let newPage = page;
            if (newPage > maxPage) {
                newPage = maxPage;
                setPage(newPage);
            } else if (getData) getData();
            else getModel(undefined, undefined, undefined, newPage);

            return true;
        } finally {
            setLoading(false);
        }
    };

    const deleteManyModel = async (ids: (string | number)[], getData?: () => void): Promise<any> => {
        setLoading(true);
        try {
            await new Promise((res) => setTimeout(res, 200));
            let data = loadFromLS();
            data = data.filter((item) => !ids.includes(item._id));
            saveToLS(data);
            message.success(`Xóa thành công ${ids.length} mục`);

            const maxPage = Math.ceil((total - ids.length) / limit) || 1;
            let newPage = page;
            if (newPage > maxPage) {
                newPage = maxPage;
                setPage(newPage);
            } else if (getData) getData();
            else getModel(undefined, undefined, undefined, newPage);

            return true;
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (rec?: T) => {
        if (rec) setRecord(rec);
        setEdit(true);
        setIsView(false);
        setVisibleForm(true);
    };

    const handleView = (rec?: T) => {
        if (rec) setRecord(rec);
        setEdit(false);
        setIsView(true);
        setVisibleForm(true);
    };

    const getAllModel = async (): Promise<T[]> => {
        return loadFromLS();
    };

    const getImportHeaderModel = async () => [];
    const getImportTemplateModel = async () => { };
    const postExecuteImportModel = async () => { };
    const postValidateModel = async () => { };
    const getExportFieldsModel = async () => [];
    const postExportModel = async () => new Blob();

    return {
        sort, setSort, getModel, deleteModel, deleteManyModel,
        putModel, postModel, getAllModel,
        page, setPage, limit, setLimit,
        loading, setLoading, filters, setFilters,
        condition, setCondition, edit, setEdit,
        isView, setIsView, visibleForm, setVisibleForm,
        total, setTotal, formSubmiting, setFormSubmiting,
        danhSach, setDanhSach, record, setRecord,
        importHeaders, setImportHeaders,
        handleEdit, handleView, selectedIds, setSelectedIds,
        initFilter, getImportHeaderModel, getImportTemplateModel,
        postExecuteImportModel, postValidateModel,
        getExportFieldsModel, postExportModel,
    };
};

export default useLocalModel;
