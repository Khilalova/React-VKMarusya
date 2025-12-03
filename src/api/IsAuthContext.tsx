import { createContext, ReactNode, useContext } from "react";

interface AuthContextType {
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useIsAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
      throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

// Провайдер контекста
interface AuthProviderProps {
  children: ReactNode;
  isAuthenticated: boolean;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children, isAuthenticated }) => {
  return (
      <AuthContext.Provider value={{ isAuthenticated }}>
          {children}
      </AuthContext.Provider>
  );
};

