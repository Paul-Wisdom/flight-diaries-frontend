import axios from "axios"
import type { DiaryEntry, NewDiaryEntry } from "../types"

const base_URL = 'http://localhost:3000/api/diaries'
const getAll = async () => {
    return await axios.get<DiaryEntry[]>(base_URL)
}

const addDiaryEntry = async (entry: NewDiaryEntry)=> {
    return await axios.post<DiaryEntry>(base_URL, entry)
}
export default {getAll, addDiaryEntry}
