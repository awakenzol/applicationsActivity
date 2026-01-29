import { useState, useEffect } from 'react';
import './style.css';
import LeftBlock from '../NewApplicationLeftSecondLeftBlock/NewApplicationLeftSecondLeftBlock'







export default function NewApplicationSection ({ nameUser }) {



const [application,setApplication] = useState([])
const [type,setType] = (useState(''))
const [priority,setPriority] = (useState(''))
const [place,setPlace] = (useState('Кабинет, этаж, корпус'))
const [number,setNumber] = (useState('+7(___)___-__-__'))
const [message,setMessage] = (useState(''))
const [name,setName] = (useState(''))
const [surname,setSurname] = (useState(''))
const [date, setDate] = useState(new Date())



useEffect(() => {
  setName(nameUser.name)
    setSurname(nameUser.surname)
    // setInterval(() => setNow(new Date()),1000)
     setInterval(() =>setDate(new Date()),1000)
     
}, []
)


async function fetchApplications(e){
   
     e.preventDefault();
     
 const data = {
      type,
      priority,
      place, 
      number,
      message,
      name,
      surname,
      date,
    };
 


const applicationsData = await fetch('http://localhost:5432/applications',{

 method: 'POST',
 headers: {
    'Content-Type': 'application/json', 
  },
  body: JSON.stringify(data),
},
)

const result = await applicationsData.json()
}




return (
    <section>

         <p className='test'>Время сейчас:  {date.toLocaleString()}</p>

        <div className="containerForm">
            <div className="">
                Вы зашли как
                {nameUser.name}
                {nameUser.surname}
            </div>
   <div className="mainBlock">
        <LeftBlock/>
     
   
     

        <div className="applicationBlock">
            <div className='applicationBlockStyle'>
            <h2>Создать новую заявку</h2>
        <form onSubmit={fetchApplications} className="applicationForm"action="">
            {/* <label htmlFor="">
                тип оборудования
            </label> */}
            <select 
  value={type} 
  onChange={(e) => setType(e.target.value)}
>
  <option value="">Выберите тип оборудования</option>
  <option value="компьютер">Компьютер</option>
  <option value="копировальная техника">Копировальная техника</option>
  <option value="переферия">Проблемы с периферией</option>
  <option value="касса">Проблемы с кассовым оборудованием</option>
  <option value="программное обеспечение">Проблемы с программным обеспечением</option>
</select>
                 {/* <label htmlFor="">
                Приоритет
            </label> */}
            <select value={priority}
             onChange={(e) => setPriority(e.target.value)}>
                <option value="">Приоритет</option>
                <option value="Низкий">низкий</option>
                <option value="Средний">средний</option>
                <option value="Высокий">высокий</option>
            </select>

 {/* <label htmlFor="">
                Местоположение
            </label> */}
 <input
 onChange={(e) => setPlace(e.target.value)} 
 type="text"
  value={place}/>
{/* 
 <label htmlFor="">
                Контактный телефорн
            </label> */}
 <input 
 onChange={(e) => setNumber(e.target.value)} 
 type="text"
  value={number}/>

{/* <label htmlFor="">Описание проблемы</label> */}
 <textarea 
 onChange={(e) => setMessage(e.target.value)} 
 name="message" 
 value={message}>

    

</textarea>

<input type="file" id="avatar" name="avatar" accept="image/png, image/jpeg" />

<button type="submit" onClick={() => setDate(date.toLocaleString())}>Отправить</button>


        </form>
</div>
         <div className="latestApplication">
    <h2>Последние заявки</h2>
    <a href="">Посмотреть все</a>
        </div>
        <div className="latestApplicationsList">
            <ul>
                <li>ОПИСАНИЕ</li>
                <li>ТИП</li>
                <li>СТАТУС</li>
                <li>ПРИОРИТЕТ</li>
                <li>ДАТА</li>

            </ul>
        </div>

        <div className="">
            <ul>
                <li>+</li>
                <li>+</li>
                <li>+</li>
                <li>+</li>
                <li>+</li>

            </ul>
        </div>

        </div>
</div>
       

        </div>
    </section>
)

}