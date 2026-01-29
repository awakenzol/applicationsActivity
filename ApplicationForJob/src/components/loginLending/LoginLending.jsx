import { useEffect, useState } from 'react';
import './style.css';
import UserLogin from '../userLogin/userLogin';
import RootLogin from '../rootLogin/rootLogin';
export default function LoginLending ({setTab, setName}) {


const [users,setUsers] = useState([])
const [login,setLogin] = useState('Введите логин')
const [password,setPassword] = useState('пароль')
const [form, setForm] = useState('users')
const [click,setClick] = useState(1)



function loginClear(){
    setLogin('')
}

function passClear(){
    setPassword('')
}


function rootShow(){
    setClick(prev => prev+1)
    if (click == 5) {
        setForm('root')
    }
}


async function fetchUsers() {
    const response = await fetch('http://localhost:5432/users')
    const users = await response.json()
    setUsers(users)
    console.log(users);


const userLoginned = localStorage.getItem('user')
if (userLoginned) {
const us = JSON.parse(userLoginned)


const exists = users.some(item => 
  JSON.stringify(item) === JSON.stringify(us)
);

if(!exists) {
    localStorage.clear();
    setTab('login')
}


    console.log(us)
    console.log(userLoginned)
    console.log(exists)
    setTab('welcome');
    setName(us)

}
    
}



useEffect(() => {
fetchUsers();

console.log(form)
}, [])





// function effectUser() {
// const userLoginned = localStorage.getItem('user')

// if(userLoginned){
    
   
// }
// }


    return (
        <section>


            <button className='root'onClick={rootShow}>
                root root root
            </button>
<div className="containerForms">
<div className='loginBlock'>

{form == 'users' &&(
<UserLogin setTab={setTab} setName={setName}/>
)}

{form == 'root' &&(
<RootLogin setTab={setTab} setName={setName}/>
)}
   
    
</div>
</div>
        </section>
    )
}