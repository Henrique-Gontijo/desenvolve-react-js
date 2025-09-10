import { useContext } from 'react';

import { UserContext } from '../../contexts/user.js';

function Name()
{
    const {students, setStudents} = useContext(UserContext);

    return (
        <div>
            <span>Seja bem-vindo {students}!</span>
            <br />
            <button onClick={() => setStudents("Carlos")}>Trocar Nome</button>
        </div>
    );
}

export default Name;