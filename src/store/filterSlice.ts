import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { FilterState } from '../types';

interface FilterSliceState {
  filter: FilterState;
}

const initialState: FilterSliceState = {
  filter: {
    status: 'all',
    priority: 'all',
    category: 'all',
    search: '',
    dateRange: {},
  },
};

const filterSlice = createSlice({
  name: 'filter',
  initialState,
  reducers: {
    setStatusFilter: (state, action: PayloadAction<FilterState['status']>) => {
      state.filter.status = action.payload;
    },

    setPriorityFilter: (state, action: PayloadAction<FilterState['priority']>) => {
      state.filter.priority = action.payload;
    },

    setCategoryFilter: (state, action: PayloadAction<string>) => {
      state.filter.category = action.payload;
    },

    setSearchFilter: (state, action: PayloadAction<string>) => {
      state.filter.search = action.payload;
    },

    setDateRangeFilter: (state, action: PayloadAction<FilterState['dateRange']>) => {
      state.filter.dateRange = action.payload;
    },

    clearFilters: (state) => {
      state.filter = initialState.filter;
    },

    setMultipleFilters: (state, action: PayloadAction<Partial<FilterState>>) => {
      state.filter = { ...state.filter, ...action.payload };
    },
  },
});

export const {
  setStatusFilter,
  setPriorityFilter,
  setCategoryFilter,
  setSearchFilter,
  setDateRangeFilter,
  clearFilters,
  setMultipleFilters,
} = filterSlice.actions;

export default filterSlice.reducer;
