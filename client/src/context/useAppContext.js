import { useContext } from "react";
import { AppContext } from './AppContextDefinition.jsx';

export const useAppContext = () => {
    return useContext(AppContext)
}
