import { configureStore } from '@reduxjs/toolkit'
import savedReducer from './savedSlice'

const store = configureStore({
  reducer: {
    saved: savedReducer
  }
})

store.subscribe(() => {
  try {
    const state = store.getState()
    localStorage.setItem('foodfacts-saved', JSON.stringify(state.saved.items))
  } catch {
    // localStorage may be unavailable or full; ignore write failures silently
  }
})

export default store
