import type { FieldErrors, UseFormRegister } from "react-hook-form"
import  type { TaskFormData } from "@/types/index";
import ErrorMessage from "../ErrorMessage";
import { useQueryClient } from "@tanstack/react-query";

type TaskFormProps = {
    errors: FieldErrors<TaskFormData>
    register: UseFormRegister<TaskFormData>
}

export default function TaskForm({errors, register} : TaskFormProps) {
    const queryClient = useQueryClient()
    queryClient.invalidateQueries({queryKey: ['task']})

    return (
        <>
            <div className="flex flex-col gap-5">
                <label
                    className="font-normal text-2xl"
                    htmlFor="name"
                >Task Name</label>
                <input
                    id="name"
                    type="text"
                    placeholder="Task Name"
                    className="w-full p-3  border-gray-300 border"
                    {...register("name", {
                        required: "The Task Name is Required",
                    })}
                />
                {errors.name && (
                    <ErrorMessage>{errors.name.message}</ErrorMessage>
                )}
            </div>

            <div className="flex flex-col gap-5">
                <label
                    className="font-normal text-2xl"
                    htmlFor="description"
                >Description</label>
                <textarea
                    id="description"
                    placeholder="Task Description"
                    className="w-full p-3  border-gray-300 border"
                    {...register("description", {
                        required: "The Description is Required"
                    })}
                />
                {errors.description && (
                    <ErrorMessage>{errors.description.message}</ErrorMessage>
                )}
            </div>
        </>
    )
}