import { useEffect, useState, useRef } from 'react';
import './style.css';
export default function RootEditUser() {

const [user,setUser] = useState([]);
const [editedUser, setEditedUser] = useState([]);
const [active, setActive] = useState(null);
const [isDeleteVisible, setDeleteVisible] = useState(false);


const [id, setId] = useState([]);
const [name, setName] = useState('');
const [surname, setSurname] = useState('');
const [login, setLogin] = useState('');
const [password, setPassword] = useState('');
const [number, setNumber] = useState('');
const [jobTitle, setjobTitle] = useState('');


const data = {
id,
name,
surname,
login,
password,
number,
jobTitle
};

const myRef = useRef(null);


async function fetchUsers() {
    const response = await fetch('http://localhost:5432/users')
    const users = await response.json()
    setUser(users)
    setEditedUser(users)
    setId(users.id)
    console.log(user)
    console.log(id)
}

const handleSave = () => {
  if (active !== null) {
    console.log(isDeleteVisible)
    const userToUpdate = editedUser[active];
    editUsers(userToUpdate);
    setActive(null)
  }
};

async function editUsers(user) {
  const response = await fetch(`http://localhost:5432/users/${user.id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: user.name,
      surname: user.surname,
      login: user.login,
      password: user.password,
      number: user.number,
      jobTitle: user.jobTitle
    }),
  });
  const result = await response.json();
  // обработка результата
  console.log(result);
}


async function deleteUsers(user) {
  const response = await fetch(`http://localhost:5432/users/${user.id}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const result = await response.json();
  // обработка результата
  console.log(result);
}

function deleteBtn(){
  if(active != null){
    const userToDelete = editedUser[active];
    deleteUsers(userToDelete)
  }
}

function editBtn(){
 

}

const handleUserChange = (index, field, value) => {
  const updatedUsers = [...user];
  updatedUsers[index] = { ...updatedUsers[index], [field]: value };
  setEditedUser(updatedUsers);
}

const handleApply = () => {
  
  // возможно, вызов функции для отправки на сервер
  // editUsers();
}


useEffect(() => {
fetchUsers();


}, [])

    return(
      
        
        
         <div className="usersBlock">
          <ul className='usersList'>
            <li className='usersHead'>
          <ul className='usersHead'>
            <li className='usersHeadElement'>
              id
            </li>
            <li className='usersHeadElement'>
              Имя пользователя
            </li>
            <li className='usersHeadElement'>
              Фамилия пользователя
            </li>
            <li className='usersHeadElement'>
              Логин
            </li>
            <li className='usersHeadElement'>
              Пароль
            </li>
            <li className='usersHeadElement'>
              Должность
            </li>
            <li className='usersHeadElement'>
              Номер
            </li>
           
          </ul>
          </li>
            {user.map((users, index) =>(
            <li key={index}>
              <ul className='usersInfo'>

                <li className='usersInfoLiEl'>
                <input onChange={(e) => handleUserChange(index, 'id', e.target.value)}
                 type="text"
                  value={editedUser[index].id} 
                   disabled= {active !== index}/>
                  
                </li>

                <li className='usersInfoLiEl'>
                <input  onChange={(e) => handleUserChange(index, 'name', e.target.value)}
                 type="text" 
                 value={editedUser[index].name}
                  disabled= {active !== index}/>
                 
                </li>

                <li className='usersInfoLiEl'>
                <input  onChange={(e) => handleUserChange(index, 'surname', e.target.value)}
                 type="text"
                value={editedUser[index].surname} 
                  disabled= {active !== index}/>
                 
                </li>

                <li className='usersInfoLiEl'>
                <input  onChange={(e) => handleUserChange(index, 'login', e.target.value)}
                 type="text"
                  value={editedUser[index].login}
                   disabled= {active !== index}/>
                  
                </li>

                <li className='usersInfoLiEl'>
                <input
                onChange={(e) => handleUserChange(index, 'password', e.target.value)}
                  type="text"
                   value={editedUser[index].password}
                   disabled= {active !== index}/>
                   
                </li>

                 <li className='usersInfoLiEl'>
                <input
                onChange={(e) => handleUserChange(index, 'jobTitle', e.target.value)}
                  type="text"
                   value={editedUser[index].jobtitle}
                   disabled= {active !== index}/>
                   
                </li>

                   <li className='usersInfoLiEl'>
                <input
                onChange={(e) => handleUserChange(index, 'number', e.target.value)}
                  type="text"
                   value={editedUser[index].number}
                   disabled= {active !== index}
                   />
                </li>


              <li className='usersInfoLiEl'>

<button 
                  className='editBtn'
                  onClick={() =>setActive(index)}
                  style={{ display: active !== index ? 'block' : 'none' }}>
                   

<svg version="1.0" xmlns="http://www.w3.org/2000/svg"
 width="15pt" height="15pt" viewBox="0 0 512.000000 512.000000"
 preserveAspectRatio="xMidYMid meet">

<g transform="translate(0.000000,512.000000) scale(0.100000,-0.100000)"
 stroke="none">
<path d="M4090 5091 c-124 -40 -156 -64 -390 -297 l-225 -224 547 -547 548
-548 211 210 c225 224 277 290 310 394 45 146 35 280 -33 421 -38 80 -52 97
-257 301 -230 230 -270 259 -401 294 -77 21 -241 19 -310 -4z"/>
<path d="M1743 2837 l-1422 -1422 -162 -650 c-119 -477 -161 -658 -155 -678 9
-36 46 -74 81 -83 27 -7 1276 296 1325 322 14 7 661 649 1438 1426 l1412 1413
-548 548 -547 547 -1422 -1423z"/>
</g>
</svg>

                  </button>




  {active == index && (
                  <button 
                  onClick={()=>deleteBtn()}
                  style={{ display: 'block' }}
                  className='deleteBtn'>
                 
<svg width="15pt" height="15pt" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M6.30958 3.54424C7.06741 2.56989 8.23263 2 9.46699 2H20.9997C21.8359 2 22.6103 2.37473 23.1614 2.99465C23.709 3.61073 23.9997 4.42358 23.9997 5.25V18.75C23.9997 19.5764 23.709 20.3893 23.1614 21.0054C22.6103 21.6253 21.8359 22 20.9997 22H9.46699C8.23263 22 7.06741 21.4301 6.30958 20.4558L0.687897 13.2279C0.126171 12.5057 0.126169 11.4943 0.687897 10.7721L6.30958 3.54424ZM10.2498 7.04289C10.6403 6.65237 11.2734 6.65237 11.664 7.04289L14.4924 9.87132L17.3208 7.04289C17.7113 6.65237 18.3445 6.65237 18.735 7.04289L19.4421 7.75C19.8327 8.14052 19.8327 8.77369 19.4421 9.16421L16.6137 11.9926L19.4421 14.8211C19.8327 15.2116 19.8327 15.8448 19.4421 16.2353L18.735 16.9424C18.3445 17.3329 17.7113 17.3329 17.3208 16.9424L14.4924 14.114L11.664 16.9424C11.2734 17.3329 10.6403 17.3329 10.2498 16.9424L9.54265 16.2353C9.15212 15.8448 9.15212 15.2116 9.54265 14.8211L12.3711 11.9926L9.54265 9.16421C9.15212 8.77369 9.15212 8.14052 9.54265 7.75L10.2498 7.04289Z" />
</svg>

                  </button>
  )}




                  
                </li>
               
                  
                
              </ul>
              
            </li>
          ))}
           
          </ul>
         
{active != null && (
  <>
        <button className='confirmBtn'
          onClick={() => handleSave()}>Применить</button>

           <button className='confirmBtn'
           onClick={() => setActive(null)}
          >Отменить</button>
          </>
)}
           </div>
       



)}
        