const initialState = {
    bikes: [], // Array of bikes
    loading: false,
};

export const bikesReducer = (state = initialState, action) => {
    switch (action.type) {
        case 'GET_ALL_BIKES':
            return { ...state, bikes: action.payload }; // Update bikes data
        case 'SET_LOADING':
            return { ...state, loading: action.payload }; // Update loading state
        default:
            return state;
    }
};
