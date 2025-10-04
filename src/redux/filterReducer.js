import { createReducer } from '@reduxjs/toolkit';
import { setFilter } from './filterActions';

const initialState = '';

export const filterReducer = createReducer(initialState, builder => {
  builder.addCase(setFilter, (_, action) => action.payload);
});
