        import './style.css'
import SecondLeftBlock from '../NewApplicationLeftSecondLeftBlock/NewApplicationLeftSecondLeftBlock'

       export default function LeftBlock (){
        
        return (
   <div className="applicationLeftBlocks">
    
                <div className="fastDeals">
                    <strong>Быстрые действия</strong>
                    <ul className='fastDealsList'>
                        <li><button>Новая заявка</button></li>
                        <li><button>Мои заявки</button></li>
                        <li><button>Статистика</button></li>
                    </ul>
                </div>

                <SecondLeftBlock/>
            </div>
            )
       }
    