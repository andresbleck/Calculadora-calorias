import { v4 as uuidv4 } from "uuid"
import { categories } from "../data/categories"
import type { ActivityActions, ActivityState } from "../reducers/activity-reducer"
import type { Activity } from "../types/index"
import { useEffect, useState, type FormEvent } from "react"


type FormProps = {
  dispatch: React.Dispatch<ActivityActions>,
  state: ActivityState
};

const initialState : Activity={
  id: uuidv4(),//generador de ids unico
  category: 1,
  name: '',
  calories: 0,
}

export default function Form({ dispatch,state }: FormProps) {
  const [activity, setActivity] = useState<Activity>(initialState)

  useEffect(() => {
    if(state.activeId){
      const selectActivity =state.activities.filter(stateActivity => stateActivity.id === state.activeId)[0]
      setActivity(selectActivity)
    }
  },[state.activeId])

  const handleChangue = (e:React.ChangeEvent<HTMLInputElement>|React.ChangeEvent<HTMLSelectElement>) =>{
    const isNumber = ['category', 'calories'].includes(e.target.id) //verfica si calorias y categorias son numeros
    setActivity({
        ...activity,//para no perder los registros q vamos escribienso
        [e.target.id]: isNumber ? +e.target.value : e.target.value //si son numeros los transforma en number sino los deja en string
    })
    
  }

  const isValidActivity =() =>{//para verificar si los campos estanc ompletos , va junto al disable
    const{name,calories} = activity
    return name.trim() !== '' && calories>0
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) =>{
    e.preventDefault()

    dispatch({type:'save-activity', payload:{newActivity:activity}})

    setActivity({
      ...initialState,
      id:uuidv4()
    })//con esto reinicio el form una vez que lo envio.
  }
  return (
    <form className="space-y-5 bg-white shadow p-10 rounded-lg"
    onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-3">
            <label htmlFor="category" className="font-bold">Categoria: </label>
            <select className="border border-slate-300 p-2 w-full bg-white" id="category" value={activity.category} onChange={handleChangue}> 
                {categories.map(category => (
                    <option key={category.id} value={category.id}>
                        {category.name}
                    </option>
                ))}
            </select>
        </div>

        <div className="grid grid-cols-1 gap-3">
          <label htmlFor="name" className="font-bold">Actividad: </label>
          <input id="name" type="text" className="border border-slate-300 p-2 rounded-lg" 
          placeholder="Ej Comida: Jugo de Naranja - Ejercicio: Saltar la cuerda" value={activity.name}  onChange={handleChangue}/>      
        </div>

        <div className="grid grid-cols-1 gap-3">
          <label htmlFor="calories" className="font-bold">Calorias: </label>
          <input id="calories" type="number" className="border border-slate-300 p-2 rounded-lg" 
          placeholder="Ej Calorias: 200 o 300" value={activity.calories}  onChange={handleChangue}/> {/* value sirve para enlazar el usestate al form*/}
        </div>

        <input type="submit" className="bg-gray-800 hover:bg-gray-900 w-full p-2 font-bold uppercase text-white cursor-pointer disabled:opacity-10"
        value={activity.category ===1 ? 'Guardar Comida' : 'Guardar ejercicio'} disabled={!isValidActivity()}/>
    </form>
  )
}
