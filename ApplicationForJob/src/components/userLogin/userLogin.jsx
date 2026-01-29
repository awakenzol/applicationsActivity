 import { useEffect, useState } from 'react';
 import './userLogin.css';
 
 export default function UserLogin ({setTab, setName}) {
 
 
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
 }, [])

return (

 <form className='loginForm'action="">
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
         type="text" name="user"  />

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
         name="user1" 
        
         />

        <button 
        type='button'
        onClick={() => {
           if(users.some(user => user.login === login && user.password === password)){
    const userName = users.find(user => user.login === login && user.password === password);
    setName(userName);
    setTab('welcome');
   
    localStorage.setItem('user', JSON.stringify(userName));
    // console.log('yeap');
} else {
            console.log('nope')
           }
        }}>Войтии</button>

    </form>

)




}
 
 























