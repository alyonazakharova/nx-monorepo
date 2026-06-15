/* eslint-disable @typescript-eslint/no-explicit-any */
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { validate, ValidationError } from 'class-validator';
import { plainToInstance } from 'class-transformer';

export enum FormAction {
    CREATE = 'create',
    UPDATE = 'update',
}

interface FormState<T> {
    formData: T;
    isValid: boolean;
    defaultData: T;
    validationErrors: Partial<Record<keyof T, string>>;
    setFormData: (data: Partial<T>, validationClass?: new () => T, action?: FormAction) => Promise<void>;
    clearFormData: () => void;
    handleInputChange: (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
        validationClass?: new () => T,
    ) => Promise<void>;
    validateForm: (validationClass: new () => T) => Promise<boolean>;
}

// Universal form store for managing form data and validation using Zustand + class-validator
export const createFormStore = <T extends object>() => {
    return create<FormState<T>>()(
        devtools(
            (set, get) => ({
                formData: {} as T,
                isValid: false,
                defaultData: {} as T,
                validationErrors: {},

                setFormData: async (
                    data: Partial<T>,
                    validationClass?: new () => T,
                    processOfForm = FormAction.CREATE,
                ) => {
                    const currentFormData = get().formData as T;

                    // If editing and no data in store yet, set initial data
                    if (!Object.keys(currentFormData).length && processOfForm === FormAction.UPDATE) {
                        set({ formData: data as T, defaultData: data as T });
                    }

                    // Merge new data with existing
                    set((state) => ({
                        formData: {
                            ...state.formData,
                            ...data,
                        },
                    }));

                    const newFormData = get().formData as T;

                    // Validate if validation class provided
                    if (validationClass) {
                        const instance = plainToInstance(validationClass, newFormData);
                        const errors = await validate(instance, {
                            skipMissingProperties: false,
                            whitelist: true,
                            forbidNonWhitelisted: false,
                        });

                        if (errors.length > 0) {
                            const formattedErrors = errors.reduce(
                                (acc, err: ValidationError) => {
                                    if (err.property && err.constraints) {
                                        // Get first error message for each field
                                        acc[err.property as keyof T] = Object.values(err.constraints)[0];
                                    }
                                    return acc;
                                },
                                {} as Partial<Record<keyof T, string>>,
                            );

                            set({ validationErrors: formattedErrors, isValid: false });
                        } else {
                            set({ validationErrors: {}, isValid: false });
                        }
                    }

                    // Check if there are changes compared to default data
                    const defaultData = get().defaultData;
                    if (Object.keys(defaultData).length) {
                        let hasChanges = false;

                        // Check if any values changed
                        hasChanges = !Object.keys(defaultData).every(
                            (key) =>
                                (defaultData as Record<string, any>)[key] === (newFormData as Record<string, any>)[key],
                        );

                        // Check if number of keys changed
                        if (Object.keys(defaultData).length !== Object.keys(newFormData).length) {
                            hasChanges = true;
                        }

                        // Set isValid if no errors and has changes
                        const currentErrors = get().validationErrors;
                        if (Object.keys(currentErrors).length === 0 && hasChanges) {
                            set({ isValid: true });
                        } else {
                            set({ isValid: false });
                        }
                    } else {
                        // For new forms (no default data), check only validation errors
                        const currentErrors = get().validationErrors;
                        if (Object.keys(currentErrors).length === 0 && Object.keys(newFormData).length > 0) {
                            set({ isValid: true });
                        }
                    }
                },

                clearFormData: () => {
                    set({
                        formData: {} as T,
                        isValid: false,
                        defaultData: {} as T,
                        validationErrors: {},
                    });
                },

                handleInputChange: async (e, validationClass) => {
                    const { name, value, type, checked } = e.target as HTMLInputElement;

                    // Handle different input types
                    let processedValue: any = value;
                    if (type === 'checkbox') {
                        processedValue = checked;
                    } else if (type === 'number') {
                        processedValue = value === '' ? undefined : Number(value);
                    }

                    await get().setFormData({ [name]: processedValue } as Partial<T>, validationClass);
                },

                validateForm: async (validationClass: new () => T) => {
                    const formData = get().formData;
                    const instance = plainToInstance(validationClass, formData);
                    const errors = await validate(instance, {
                        skipMissingProperties: false,
                        whitelist: true,
                        forbidNonWhitelisted: false,
                    });

                    if (errors.length > 0) {
                        const formattedErrors = errors.reduce(
                            (acc, err: ValidationError) => {
                                if (err.property && err.constraints) {
                                    acc[err.property as keyof T] = Object.values(err.constraints)[0];
                                }
                                return acc;
                            },
                            {} as Partial<Record<keyof T, string>>,
                        );

                        set({ validationErrors: formattedErrors, isValid: false });
                        return false;
                    }

                    set({ validationErrors: {}, isValid: true });
                    return true;
                },
            }),
            { name: 'formStore' },
        ),
    );
};
