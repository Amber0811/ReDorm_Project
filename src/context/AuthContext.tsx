import { createContext } from "react";

export interface User {
    id: string;
    first_name: string;
    last_name: string;
    email: string;
    onboardingCompleted: boolean;
    // Add other fields as needed based on your Supabase user schema
}

interface AuthContextType {
    user: User | null;
    }

const AuthContext = createContext<AuthContextType>

export const AuthProvider: 