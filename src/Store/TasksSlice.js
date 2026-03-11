import { createSlice } from '@reduxjs/toolkit'

const initVal = {
    ids: [],
    entities: {}
}

const tasksSlice = createSlice({
    name: "tasks",
    initialState: initVal,
    reducers: {
        addTask: (state, action) => {
            
            const id = crypto.randomUUID()
            state.entities[id] = { 
                id,
                ...action.payload
            } 
            state.ids.push(id)
        },
        removeTask: (state, action) => {
            const id = action.payload
            delete state.entities[id]
            state.ids = state.ids.filter(x => x !== id)
        },
        updateTask: (state, action) => {
            const id = action.payload.id
            if (!state.entities[id]) return
            const { id: _, ...fieldsToUpdate } = action.payload
            state.entities[id] = { ...state.entities[id], ...fieldsToUpdate }
        },
        removeTasksFromProject: (state, action) => {
            const projectId = action.payload 
            const idsToDelete = state.ids.filter(id => state.entities[id].projId === projectId)
            idsToDelete.forEach(id => delete state.entities[id])
            state.ids = state.ids.filter(id => !idsToDelete.includes(id))
        },
        removeAllTasksOnLogout: (state, action) => {
            state.ids = []
            state.entities = {}
        }
    }
})

export const { addTask, removeTask, updateTask, removeTasksFromProject, removeAllTasksOnLogout } = tasksSlice.actions
export default tasksSlice.reducer
