import { createStore, applyMiddleware, combineReducers } from 'redux';
import { thunk } from 'redux-thunk'; // Correct import
import { bikesReducer } from './reducers/bikesReducer';
import { alertsReducer } from './reducers/alertsReducer';
import { bookingsReducer } from './reducers/bookingsReducer';

const rootReducer = combineReducers({
    bikes: bikesReducer, // Accessed as state.bikes
    alerts: alertsReducer,
    bookingsReducer // Accessed as state.alerts
});

const store = createStore(
    rootReducer,
    applyMiddleware(thunk) // Apply thunk middleware
);

export default store;
