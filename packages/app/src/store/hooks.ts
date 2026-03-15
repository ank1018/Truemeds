import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch } from './configureStore';
import type { RootState } from './rootReducer';

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
