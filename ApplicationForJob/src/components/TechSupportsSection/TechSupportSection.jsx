import { useState, useEffect } from 'react';
import LoginHeaderSection from '../loginHeader/LoginHeader'
import './TechSupportSection.css';


 





export default function NewApplicationSection () {

     const [applications,setApplication] = useState([])

    const [user,setUser] = useState([])


      


async function gethhUsers() {
    const response = await fetch('http://localhost:5432/users')
    const users = await response.json()
    setUser(users);
  


}
 useEffect(() => {
    fetchUsers();
    gethhUsers();
  }, []);

 async function fetchUsers() {
    const response = await fetch('http://localhost:5432/applicationslist')
    const application = await response.json()
    setApplication(application)
}




  
    return(
      
        <section>
            <div className="containerForm">
    
        
              

                 <div className="ApplicationsList">
                    <h2>Заявки</h2>

                    <select name="" id="">
                        <option value="">Фильтр</option>
                        <option value="">По дате</option>
                        <option value="">По приоритету</option>
                          <option value="">По статусу</option>


                    </select>
                    <ul>
                        <li>
                           
                          
{applications.map((application, index) => (
  <li className = "cardBox" key={index} >
    <div className="application">
       
        <div className="userInfo">

        <span className="">
   <strong>{application.name}</strong>
       <strong>{application.surname}</strong>
        </span>
   
       <p className='numberBlock'><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 512 512">
<g>
<path d="M 361.50 478.39 C298.03,467.07 225.06,424.79 160.63,362.00 C91.41,294.53 45.12,217.18 33.52,149.62 C32.69,144.73 32.00,139.37 32.00,137.70 C32.00,124.70 91.74,51.51 115.23,35.73 C123.57,30.14 127.20,30.78 135.52,39.32 C150.06,54.24 191.99,124.26 197.95,143.57 C199.82,149.63 199.86,150.40 198.44,153.81 C196.59,158.25 191.38,163.74 180.00,173.26 C168.81,182.61 156.00,195.13 156.00,196.71 C156.00,197.40 157.62,202.81 159.60,208.74 C167.80,233.27 182.86,259.82 200.58,281.00 C208.04,289.92 224.96,306.65 233.88,313.92 C255.04,331.19 288.18,348.87 309.90,354.48 L 316.29 356.13 L 320.75 351.82 C323.21,349.44 330.29,341.65 336.48,334.50 C350.20,318.68 353.44,315.54 358.16,313.58 C361.44,312.21 362.34,312.21 367.09,313.62 C381.67,317.95 416.48,337.30 451.81,360.73 C475.74,376.59 482.25,384.15 478.93,392.17 C475.98,399.29 464.74,411.62 445.35,429.02 C422.87,449.20 396.62,469.40 383.50,476.61 C376.56,480.42 374.03,480.63 361.50,478.39 ZM 367.63 232.10 C365.74,209.47 356.47,189.63 340.00,172.96 C329.07,161.90 318.15,154.69 305.29,150.04 C296.52,146.87 282.56,144.00 275.87,144.00 L 272.00 144.00 L 272.00 127.86 L 272.00 111.71 L 281.11 112.40 C297.97,113.67 314.63,118.27 329.50,125.75 C353.08,137.62 374.73,159.52 386.93,183.83 C393.86,197.64 400.00,222.08 400.00,235.88 L 400.00 240.00 L 384.14 240.00 L 368.29 240.00 L 367.63 232.10 ZM 447.60 230.03 C446.19,209.60 442.55,193.21 435.47,175.44 C410.10,111.70 351.02,68.81 282.51,64.38 L 272.00 63.71 L 272.00 47.85 L 272.00 32.00 L 276.25 32.00 C284.79,32.00 302.79,34.12 314.23,36.48 C344.97,42.80 377.62,58.11 401.73,77.49 C425.39,96.52 447.70,124.97 460.64,152.61 C471.84,176.56 480.00,211.52 480.00,235.61 L 480.00 240.00 L 464.14 240.00 L 448.29 240.00 L 447.60 230.03 Z" fill="#fff"/>
</g>
</svg>{application.number}</p>

          </div>

       
          
   

      <ul className='applicationCard'>
        <li><p>Местоположение</p> <strong>{application.place}</strong></li>
        <li><p>Оборудование </p><strong>{application.type}</strong></li>
        <li><p>Дата создания </p><strong>{application.date}</strong></li>
        <li><p>Приоритет </p><strong>{application.priority}</strong></li>
        <li><p>Статус </p><strong>в работе</strong></li>
        <li><p className='comment'>Комментарий </p> <strong>{application.message}</strong></li>
      </ul>
    </div>
  </li>
))}

     
                                
                                
                            
                        </li>
                    </ul>
                 </div>

            </div>
        </section>
    )
}