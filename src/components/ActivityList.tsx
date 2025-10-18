import type { Activity } from "../types"
import { categories } from "../data/categories"
import { useMemo } from "react"
import { PencilSquareIcon , XCircleIcon} from "@heroicons/react/16/solid"
import type { ActivityActions } from "../reducers/activity-reducer"

export type ActivityListProps ={
    activities:Activity[],
    dispatch: React.Dispatch<ActivityActions>
}

export default function ActivityList({activities,dispatch}:ActivityListProps) {
  
    const categoryName = useMemo(()  =>
        (category:Activity['category'])=>categories.map(cat =>cat.id === category ? cat.name: '') ,
        [activities]) 

    return (
    <>
        <h2 className="text-4xl text-center font-bold text-slate-900">Comida y Actividades</h2>
    {activities.length === 0 ? (
        <p className="text-center font-bold my-5 italic text-2xl">Aún no hay registros</p>
      ) : (
        
    activities.map(activity =>(
        <div key={activity.id} className="px-5 py-10 bg-white mt-5 flex justify-between shadow max-w-4xl mx-auto">
            <div className="space-y-2 relative">
                <p className={`absolute -top-8 -left-8 px-10 py-2 text-white uppercase font-bold ${activity.category===1 ? 'bg-indigo-400': 'bg-teal-300'}`}>
                    {categoryName(+activity.category)}
                </p>
                <p className="text-2xl font-bold pt-5">
                    {activity.name}
                </p>
                <p className="font-black text-4xl text-slate-700">
                    {activity.calories} {''}
                    <span>Calorias</span>
                </p>
            </div>  


            <div className="flex gap-5 items-center">
                <button onClick={() => dispatch({type:'set-activeId',payload:{id:activity.id}})}>
                    <PencilSquareIcon
                    className="h-8 w-8 text-gray-800"
                    />
                </button>

                <button onClick={() => dispatch({type:'delete-activity',payload:{id:activity.id}})}>
                    <XCircleIcon
                    className="h-8 w-8 text-red-600"
                    />
                </button>

            </div>
        </div>
    ))
    )}

    </>
  )
}
