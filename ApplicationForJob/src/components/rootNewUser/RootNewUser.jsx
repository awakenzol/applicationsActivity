import { useEffect, useState, useRef } from 'react';
import './style.css'



export default function RootNewUser() {

    const[name,setName] = useState('Имя')
    const[surname,setSurname] = useState('Фамилия')
    const[login,setLogin] = useState('Логин')
    const[password,setPassword] = useState('Пароль')
    const [jobTitle,setJobTitle] = useState('Должность')
    const [number,setNumber] = useState('Номер телефона')


const data = {
name,
surname,
login,
password,
jobTitle,
number
};

    async function postUsers (e) {
    e.preventDefault();
      const newUser = await fetch('http://localhost:5432/users',{

 method: 'POST',
 headers: {
    'Content-Type': 'application/json', 
  },
  body: JSON.stringify(data),
},
)

console.log(data)


    }


return (
  

<div className="newUserSection">
              <form onSubmit={postUsers}
              className='newUserForm' 
              action="">
                <input 
                onChange={(e) => setName(e.target.value)}
                 onClick={()=>setName('')}
                type="text" 
                value={name}/>

                <input 
                onChange={(e) => setSurname(e.target.value)}
                 onClick={()=>setSurname('')}
                type="text"
                 value={surname}/>
                 
                <input
                 onChange={(e) => setLogin(e.target.value)}
                 onClick={()=>setLogin('')}
                 type="text" 
                 value={login}/>

                <input 
                onChange={(e) => setPassword(e.target.value)}
                 onClick={()=>setPassword('')}
                type="text"
                 value={password}/>

                 <input 
                onChange={(e) => setJobTitle(e.target.value)}
                 onClick={()=>setJobTitle('')}
                type="text"
                 value={jobTitle}/>

                  <input 
                onChange={(e) => setNumber(e.target.value)}
                 onClick={()=>setNumber('')}
                type="text"
                 value={number}/>
                 <button type='submit'>Применить</button>
              </form>

              {/* <div className="enterInformationBlock">
                <ul className="enterInformationBlockList">
                  <li><p>{name}</p></li>
                  <li><p>{surname}</p></li>
                  <li><p>{login}</p></li>
                  <li><p>{password}</p></li>
                  <li><p>{jobTitle}</p></li>
                  <li><p>{number}</p></li>
                </ul>
              </div> */}
          </div>
)
}