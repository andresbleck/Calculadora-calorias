import Form from "./components/Form"
import { useReducer , useEffect, useMemo} from "react"
import { activityReducer, initialState } from "./reducers/activity-reducer"
import ActivityList from "./components/ActivityList"
import CaloriesTracker from "./components/CaloriesTracker"

function App() {

  const [state,dispatch] = useReducer(activityReducer,initialState)
  
  //funcion para almacenar en LS
  useEffect (() => {
    localStorage.setItem('activities',JSON.stringify(state.activities))
  },[state.activities])

  const canRestartApp = useMemo(() => state.activities.length > 0, [state.activities])

  return (
    <>
       <header className="bg-slate-700 py-3">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
            <h1 className="text-center text-lg font-bold text-white uppercase">
              Contador de calorias
            </h1>
            <button className="bg-black hover:bg-slate-900 uppercase text-white font-bold rounded mx-5 p-3 text-sm disabled:opacity-10" 
            disabled={!canRestartApp}
            onClick={()=> dispatch({type:'restar-app'})}>
              Reiniciar App
            </button>
        </div>
       </header>

       <section className="bg-slate-500 py-20 px-5">
          <div className="max-w-4xl mx-auto">
            <Form 
              dispatch={dispatch}
              state={state}
            />
          </div>
       </section>

       <section className="bg-gray-800 py-10">
        <div className="max-w-4xl mx-auto">
            <CaloriesTracker 
              activities ={state.activities}
            />
        </div>

       </section>

       <section className="p-10 mx-auto  bg-slate-100">
          <ActivityList 
            activities={state.activities}
            dispatch={dispatch}
          />
       </section>
    </>
  )
}

export default App
