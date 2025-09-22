import React, { createContext, useContext, useReducer } from 'react'

const AppContext = createContext()

const initialState = {
  user: {
    userId: 'user_123',
    email: 'user@example.com',
    subscriptionTier: 'pro',
    connectedXAccounts: []
  },
  posts: [],
  schedules: [],
  xAccounts: [],
  isLoading: false,
  error: null
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload }
    case 'SET_ERROR':
      return { ...state, error: action.payload, isLoading: false }
    case 'ADD_POST':
      return { ...state, posts: [...state.posts, action.payload] }
    case 'ADD_SCHEDULE':
      return { ...state, schedules: [...state.schedules, action.payload] }
    case 'ADD_X_ACCOUNT':
      return { 
        ...state, 
        xAccounts: [...state.xAccounts, action.payload],
        user: {
          ...state.user,
          connectedXAccounts: [...state.user.connectedXAccounts, action.payload.accountId]
        }
      }
    case 'UPDATE_POST_ANALYTICS':
      return {
        ...state,
        posts: state.posts.map(post =>
          post.postId === action.payload.postId
            ? { ...post, analytics: action.payload.analytics }
            : post
        )
      }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}