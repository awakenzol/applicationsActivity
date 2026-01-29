<meta charset="UTF-8"></meta>
import { useState } from 'react'

import './App.css'

import LoginHeaderSection from './components/loginHeader/LoginHeader'
import TechSupportSection from './components/TechSupportsSection/TechSupportSection'
import NewApplicationSection from './components/ApplicationSection/NewApplicationSection/NewApplicationSection'
import LoginLending from './components/loginLending/LoginLending'
import RootLending from './components/rootLending/rootLending'
import RootNewUser from './components/rootNewUser/RootNewUser'
function App() {
  const [tab,setTab]=useState('root')
  const [nameUser, setName] = useState('name')
  const [count, setCount] = useState(0)

  return (
    <>
    <div className="containerr">
      
       <LoginHeaderSection/>
      <main>
{/* <NewApplicationSection/> */}
{tab == 'login' && (
<LoginLending setTab={setTab} setName={setName} />
)}

{tab == 'welcome' && (
<>
<NewApplicationSection nameUser = {nameUser}/>
</>
)}

{tab == 'tech' && (
<>
<TechSupportSection/>
</>
)}

{tab == 'root' && (
<>
<RootLending/>
</>
)}

{tab == 'root2' && (
<>
<RootNewUser/>
</>
)}

      </main>
    </div>
      
    </>
  )
}

export default App
