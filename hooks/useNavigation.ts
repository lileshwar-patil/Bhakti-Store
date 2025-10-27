
import { useAppContext } from '../context/AppContext';

export const useNavigation = () => {
    const { currentPage, setCurrentPage } = useAppContext();
    return { currentPage, setCurrentPage };
};
