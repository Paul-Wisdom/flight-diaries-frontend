export interface ErrorProp {
    code?: string
    message: string
}

export interface DiaryEntry {
    id: string
    date: string
    weather: string
    visibility: string
}

export interface NewDiaryEntry extends Omit<DiaryEntry, "id">{
    comment: string
}