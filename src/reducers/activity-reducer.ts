import type { Activity } from "../types"


//las acciones son las que describen que sucede cuando modificamos el state
export type ActivityActions =
{ type: 'save-activity' ,  payload: { newActivity : Activity }} |
//el type describe que esta sucediendo
//payload son los datos que se van a agregar a el state, en este caso una nueva accion con el tipo Activir=ty
{ type: 'set-activeId' ,  payload: { id : Activity['id'] }}|
{ type: 'delete-activity' ,  payload: { id : Activity['id'] }}|
{ type: 'restar-app'}

export type ActivityState ={
    activities:Activity[] //el state actual de este reducer se llama activities y va a ser de tipo Activity como arreglo 
    // , o sea     category: number  -   name: string  -   calories:number
    activeId: Activity['id']
}

//funcion para que no se pierda al recargar la pagina - si hay una act la guarda y sino devuelve un arreglo vacio
const localStorageAct = () : Activity[]=> {
    const activities =localStorage.getItem('activities')
    return activities ? JSON.parse(activities): []
}

//como dice la teoria el estado inicial, va a tomar el primer estado que va a ser StateActivity -> activities[]
export const initialState: ActivityState ={
        activities: localStorageAct(),
        activeId:''
}



//esta funcion conecta el state con la accion
export const activityReducer =(
    state: ActivityState = initialState,
    action: ActivityActions

) =>{

    if(action.type === 'save-activity'){
        //Este codigo maneja la logica para actualizar el state
        let updatedAct : Activity[] =[]
        if(state.activeId){
            updatedAct = state.activities.map(activity => activity.id ===state.activeId? action.payload.newActivity 
                : activity
            )
        }else{
            updatedAct = [...state.activities, action.payload.newActivity]
        }

       return{
            ...state,
            activities:updatedAct,
            activeId: ''//limpia el id asi no se sobreescriba

       }
    }
    if(action.type==='set-activeId'){

        return{
            ...state,
            activeId:action.payload.id
        }
    }
    if(action.type=='delete-activity'){
        return{
            ...state,
            activities:state.activities.filter(activity => activity.id !== action.payload.id)
        }
    }
    if(action.type==='restar-app'){
        return{
            activities: [],
            activeId:''
        }
    }

    return state
}