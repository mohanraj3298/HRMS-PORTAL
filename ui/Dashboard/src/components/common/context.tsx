import React, { createContext, useContext, useState } from "react";
import { getData } from "../../common/app-data";

export interface HrmsPortalContextProps {
  activeUser: [any, React.Dispatch<React.SetStateAction<any>>];
}

export const AppContext = createContext<HrmsPortalContextProps | undefined>(
  undefined
);

export const useHrmsPortalContext = () =>
  useContext(AppContext) as HrmsPortalContextProps;

interface Props {
  children?: React.ReactNode;
}

const AppContextProvider = ({ children }: Props) => {
  const [user, setUser] = useState<any>(getData("currentUser") || {});

  return (
    <AppContext.Provider value={{ activeUser: [user, setUser] }}>
      {children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
