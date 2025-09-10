import { useState, createContext, } from 'react';

export const UserContext = createContext({});

function UseProvider({children}) {
    const [students, setStudents] = useState('Henrique Lelles');
    const [numStudents, setNumStudents] = useState(10);

    return (
        <UserContext.Provider value={{students, setStudents, numStudents}}>
            {children}
        </UserContext.Provider>
    );
}

export default UseProvider;