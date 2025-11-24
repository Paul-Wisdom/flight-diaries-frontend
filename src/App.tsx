import { useEffect, useState } from "react"
import diaryService from "./services/diaryService"
import axios from "axios"
import type { DiaryEntry, ErrorProp } from "./types"

const Error = ({ error }: { error: ErrorProp | null }) => {
  if (error) {
    return <p>Error {error.code}: {error.message}</p>
  }
}

const DiaryForm = ({setError, setDiaryEntries, diaryEntries}: {setError: React.Dispatch<React.SetStateAction<ErrorProp | null>>,setDiaryEntries:  React.Dispatch<React.SetStateAction<DiaryEntry[]>>, diaryEntries: DiaryEntry[] }) => {
  const [date, setDate] = useState<string>('')
  const [visibility, setVisibility] = useState<string>('')
  const [weather, setWeather] = useState<string>('')
  const [comment, setComment] = useState<string>('')

  const addDiaryEntry = async (event: React.SyntheticEvent) => {
    event.preventDefault();

    try{
      const response = await diaryService.addDiaryEntry({date, weather, visibility, comment});
      setDiaryEntries(diaryEntries.concat(response.data))
      setComment('')
    }catch (error) {
        if (axios.isAxiosError(error)) {
          console.log(error)
          setError({code: error.code, message: error.message});
          setTimeout(() => {
            setError(null)
          }, 5000)
        }
      }
  }


  return(<form onSubmit={addDiaryEntry}>
    <div>Date: <input type="date" onChange={(event) => setDate(event.target.value)}/></div>
    <div>Visibility: 
      great <input type="radio" name="visibility"  onChange={() => setVisibility('great')}/>
      good <input type="radio" name="visibility"  onChange={() => setVisibility('good')}/>
      ok <input type="radio"  name="visibility" onChange={() => setVisibility('ok')}/>
      poor <input type="radio" name="visibility" onChange={() => setVisibility('poor')}/>
    </div>
    <div>
      Weather: 
      sunny <input type="radio" name="weather" onChange={() => setWeather('sunny')}/>
      rainy <input type="radio" name="weather" onChange={() => setWeather('rainy')}/>
      cloudy <input type="radio" name="weather" onChange={() => setWeather('cloudy')}/>
      stormy <input type="radio" name="weather" onChange={() => setWeather('stormy')}/>
      windy <input type="radio" name="weather" onChange={() => setWeather('windy')}/>
    
    </div>
    <div>Comment: <input type="text" value={comment} onChange={(event) => setComment(event.target.value)}/></div>
    <input type="submit" name="add"/>
  </form>)
}

function App() {
  const [error, setError] = useState<ErrorProp | null>(null)
  const [diaryEntries, setDiaryEntries] = useState<DiaryEntry[]>([])


  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await diaryService.getAll()
        setDiaryEntries(response.data)
      } catch (error) {
        if (axios.isAxiosError(error)) {
          console.log(error)
          setError({code: error.code, message: error.message});
          setTimeout(() => {
            setError(null)
          }, 5000)
        }
      }
    }

    fetchData()

  })

  return (
    <>
      <Error error={error}/>
      <h2>Add a new entry</h2>
      <DiaryForm setDiaryEntries={setDiaryEntries} setError={setError} diaryEntries={diaryEntries}/>
      <h1>Diary Entries</h1>
      {diaryEntries.map(d => <div key={d.id}>
        <h2>{d.date}</h2>
        <p>visibility: {d.visibility}</p>
        <p>weather: {d.weather}</p>
      </div>)}
    </>
  )
}

export default App
