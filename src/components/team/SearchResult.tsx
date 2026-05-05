import type { teamMember } from "@/types/index"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "react-toastify"
import { addUserToProject } from "@/api/TeamApi"
import { useNavigate, useParams } from "react-router-dom"

type SearchResultProps = {
    user: teamMember
    reset: () => void
}

export default function SearchResult({ user, reset } : SearchResultProps) {

    const navigate = useNavigate()
    const params = useParams()
    const projectId = params.projectId!

     const queryClient = useQueryClient()
    const { mutate } = useMutation({
        mutationFn: addUserToProject,
        onError: (error) => {
            toast.error(error.message)
        },
        onSuccess: (data) => {
            toast.success(data)
            reset()
            navigate(location.pathname, {replace: true})
            queryClient.invalidateQueries({queryKey: ['projectTeam', projectId]})
        }
    })

    const handleAddUserToProject = () => {
        const data = {
            projectId,
            id: user._id
        }
        mutate(data)
    }
  
return (
    <>
        <p className="mt-10 text-left lg:text-center font-bold">Result:</p>
        <div className="flex gap-2 lg:justify-between items-center">
            <p>{user.name}</p>
            <button
                className="text-purple-600 hover:bg-purple-100 px-8 py-3 font-bold cursor-pointer"
                onClick={handleAddUserToProject}
            >Add to Project</button>
        </div>
    </>
  )
}
