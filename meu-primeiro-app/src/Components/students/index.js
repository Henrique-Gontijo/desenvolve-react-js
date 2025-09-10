import { useContext } from 'react';

import { UserContext } from '../../contexts/user.js';
import Name from "../name";


function Students()
{
    const {numStudents} = useContext(UserContext);

    return (

        <div>
            <h2>Quantidade de Alunos: {numStudents}</h2>
            <Name />
        </div>
    );
}

export default Students;