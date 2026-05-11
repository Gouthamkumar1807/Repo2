const initialState = {
    bookings: [], // Array of bikes
    loading: false,
};

export const bookingsReducer = (state = initialState, action) => {
    switch (action.type) {
        case 'GET_ALL_BOOKINGS':
            return { ...state, bookings: action.payload }; // Update bikes data
        case 'SET_LOADING':
            return { ...state, loading: action.payload }; // Update loading state
        default:
            return state;
    }
};
