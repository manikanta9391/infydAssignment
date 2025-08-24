import {  useState } from 'react'
import './index.css'
const Home=()=>{
  
   const [type,setType]=useState('')
    console.log(type)

   return (
    <div className='div-container'>
      <main className='main-container'>
         <section className='form-section'>
            <div className='form-div'>
               <form>
                  <h2>Create Event</h2>
                  <div>
                     <label>
                        Event :
                     </label>
                     <br/>
                     <div className='buttons-group'>
                     <input type='button' value="Like" onClick={(e)=>setType(e.target.value)}/>
                     <input type='button' value="Follow" onClick={(e)=>setType(e.target.value)}/>
                     <input type='button' value="Comment" onClick={(e)=>setType(e.target.value)}/>
                     <input type='button' value="Post" onClick={(e)=>setType(e.target.value)}/>
                     </div>
                  </div>
                  <div>
                     <label>
                        Target UserId :
                     </label>
                     <br/>
                     <input type='text' placeholder='Enter UserId'   />
                  </div>
                  <div>
                     <label>Data :</label><br/>
                     <input type='text'/>
                  </div>
               
                  <div className='button-div'>
                     <button>Submit</button>
                  </div>
               </form>
            </div>
         </section>
         <section className='notification-section'>
            <h1>Notifications</h1>
            <div>

            </div>
         </section>
      </main>
    </div>
   )
}
export default Home