import { createSlice } from '@reduxjs/toolkit'


const initVal = {
    ids: [],
    entities: {
       
    }
}


const projectsSlice = createSlice({
    name: "projects",
    initialState: initVal,
    reducers: {
        addProject: (state, action) => {
            const id = crypto.randomUUID()
            state.entities[id] = {
                id,
                creationDate: Date.now(),
                ...action.payload
            }
            state.ids.push(id)
        },
        removeProject: (state, action) => {
            const id = action.payload
            delete state.entities[id]
            state.ids = state.ids.filter(x => x !== id)
        },
        updateProject: (state, action) => {
            const { id, ...fieldsToUpdate } = action.payload
            if (!state.entities[id]) return
            state.entities[id] = { ...state.entities[id], ...fieldsToUpdate }
        },
        removeAllProjectsOnLogout: (state, action) => {
            state.ids = []
            state.entities = {} 
        }
    }
})

export const { addProject, removeProject, updateProject, removeAllProjectsOnLogout } = projectsSlice.actions
export default projectsSlice.reducer
