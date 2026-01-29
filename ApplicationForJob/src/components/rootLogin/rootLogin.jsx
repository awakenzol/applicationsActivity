 import { useEffect, useState } from 'react';
 import './rootLogin.css';
 
 export default function RootLogin ({setTab, setName}) {
 
 
 const [users,setUsers] = useState([])
 const [login,setLogin] = (useState('Введите логин'))
 const [password,setPassword] = (useState('пароль'))
 
 function loginClear(){
     setLogin('')
 }
 
 function passClear(){
     setPassword('')
 }
 
 
 function rootProtocol() {
     
 }
 
 async function fetchUsers() {
     const response = await fetch('http://localhost:5432/root')
     const users = await response.json()
     setUsers(users)
     console.log(users);
 
 

 
 

 

 
 
     
 
 
     
 }
 
 
 
 useEffect(() => {
 fetchUsers();
 }, [])

return (

 <form className='rootForm'action="">
        <span><h4>
            Авторизация</h4>
            </span>
            
        <input
       
        value={login} 
        onChange={(e) => setLogin(e.target.value)}
          onClick={() => {
    if (login === 'Введите логин') {
      loginClear();
    }
  }}
        className="loginInput"
         type="text" name="root"  />

        <input
        value={password} 
        onChange={(e) => setPassword(e.target.value)}
          onClick={() => {
    if (password === 'пароль') {
      passClear();
    }
  }}
        className="loginInput"
         type="password" 
         name="" 
        
         />

        <button 
        type='button'
        onClick={() => {
           if(users.some(user => user.login === login && user.password === password)){
    const userName = users.find(user => user.login === login && user.password === password);
    setName(userName);
    setTab('root');
   
    
    // console.log('yeap');
} else {
            console.log('nope')
           }
        }}>Выйти</button>

    </form>

)




}
 
 























