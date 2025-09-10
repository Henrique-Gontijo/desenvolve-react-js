import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebaseConnection.js';

export default function Private({children}) 
{
    const [loading, setLoading] = useState(true);
    const [signed, setSigned] = useState(false);

    useEffect(() => {
        async function checkLogin() {
            const unsub = onAuthStateChanged(auth, (user) => {

                // Verifica se o usuário está logado
                if (user) {
                    const userData = {
                        uid: user.uid,
                        email: user.email,
                    }

                    localStorage.setItem('@detailUser', JSON.stringify(userData));

                    setLoading(false);
                    setSigned(true);


                } else {
                    setLoading(false);
                    setSigned(false);
                }
            });
        }

        checkLogin();
    }, []);

    if (loading) {
        return (
            <div></div>
        );
    }

    if (!signed) {
        return <Navigate to="/" />
    }

    // Se estiver logado

    return children;
}