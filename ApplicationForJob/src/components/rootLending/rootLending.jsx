import { useEffect, useState, useRef } from 'react';
import './style.css';
import RootNewUser from '../rootNewUser/RootNewUser';
import RootEditUser from '../rootEditUser/rootEditUser';

export default function RootLending() {


    return(
      <section>
       <div className="container">

        <h1>Список пользователей</h1>
          <RootEditUser></RootEditUser>

 <h2>Создать нового пользователя</h2>
       <RootNewUser></RootNewUser>
          
        
       
        </div>
      </section>
    )
}
