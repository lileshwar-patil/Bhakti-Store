
import { useAppContext } from '../context/AppContext';

export const useTheme = () => {
  const { theme, setTheme } = useAppContext();
  return { theme, setTheme };
};
