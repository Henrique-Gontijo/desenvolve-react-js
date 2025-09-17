import 'bootstrap/dist/css/bootstrap.min.css';
import * as Icon from 'react-bootstrap-icons';
import { useState, useEffect } from 'react';
import { doc, addDoc, updateDoc, deleteDoc, collection, query, orderBy, where, onSnapshot } from 'firebase/firestore'
import { signOut } from 'firebase/auth';
import { auth, db } from '../../firebaseConnection.js';

function Admin()
{
    const [taskInput, setTaskInput] = useState('');
    const [user, setUser] = useState({});
    const [tasks, setTasks] = useState([]);
    const [edit, setEdit] = useState({});

    useEffect(() => {
        async function loadTarefas() {
            const userDetail = localStorage.getItem('@detailUser');
            setUser(JSON.parse(userDetail));

            if (userDetail) {
                const data = JSON.parse(userDetail);

                const taskRef = collection(db, 'tarefas');
                const q = query(taskRef, orderBy('created', 'desc'), where('userUid', '==', data?.uid));
                const unsub = onSnapshot(q, (snapshot) => {
                    let list = [];
                    snapshot.forEach((doc) => {
                        list.push({
                            id: doc.id,
                            tarefa: doc.data().tarefa,
                            userUid: doc.data().userUid,
                        });
                    });

                    setTasks(list);
                });
            }
        }

        loadTarefas();
    }, []);

    async function handleRegister(e) {
        e.preventDefault();
        
        if (taskInput === '') {
            alert('Digite uma tarefa!');

            return;
        }

        if (edit?.id) {
            handleUpdateTask();

            return;
        }

        await addDoc(collection(db, 'tarefas'), {
            tarefa: taskInput,
            created: new Date(),
            userUid: user?.uid,
        })
        .then(() => {
            setTaskInput('');
        })
        .catch((error) => {
            console.error('Error when registering the task:\n'+error.message);
        })
    }

    async function checkTask(id) {
        const docRef = doc(db, 'tarefas', id);

        await deleteDoc(docRef);
    }

    async function editTask(item) {
        setTaskInput(item.tarefa);
        setEdit(item);
    }

    async function handleUpdateTask() {
        const docRef = doc(db, 'tarefas', edit.id);

        await updateDoc(docRef, {
            tarefa: taskInput,
        })
        .then(() => {
            setTaskInput('');
            setEdit({});
        })
        .catch((error) => {
            console.error("Error on task update:\n" + error);
            setTaskInput('');
            setEdit({});
        })
    }

    async function handleLogout(e) {
        await signOut(auth);
    }

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <h1 className="text-center">
                        <Icon.CardChecklist className="ne-3" color="royalblue" size="38" />
                        {" ToDo List"}
                    </h1>

                    <div className="card shadow mt-5">
                        <div className="card-header text-center">
                            <h4>Lista de Tarefas</h4>
                        </div>
                        <div className="card-body">
                            <div className="input-group mb-3">
                                <input type="text" id="taskInput" className="form-control" placeholder="Adicionar nova tarefa" 
                                value={taskInput} onChange={(e) => {setTaskInput(e.target.value)}}/>

                                {
                                    Object.keys(edit).lenght>0 ?
                                    (
                                        <button className="btn btn-warning" onClick={(e) => handleRegister(e)}>Atualizar</button>
                                        
                                    ) : (

                                        <button className="btn btn-primary" onClick={(e) => handleRegister(e)}>Adicionar</button>
                                    )
                                }
                            </div>
                            <ul className="list-group">

                                {
                                    tasks.map((item) => (
                                        <li key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
                                            {item.tarefa}
                                            <div>
                                                <button className="btn btn-warning btn-sm me-2" onClick={() => editTask(item)}>
                                                    <Icon.PencilSquare />
                                                </button>
                                                <button className="btn btn-success btn-sm me-2" onClick={() => checkTask(item.id)}>
                                                    <Icon.Check2Square />
                                                </button>
                                            </div>
                                        </li>
                                    ))
                                }

                            </ul>
                        </div>
                        <div className="card-footer text-center">
                            <button className="btn btn-secondary btn-sm" onClick={(handleLogout)}>
                                <Icon.DoorClosed /> Fazer Logout
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Admin;