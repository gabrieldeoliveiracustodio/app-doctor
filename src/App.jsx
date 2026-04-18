import { useState } from 'react'
import { ChartNoAxesColumn, Bell, Eye, Heart, Boxes, Baby } from 'lucide-react';
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <header>
    <ChartNoAxesColumn  className='linha'/>
    <Bell className='not'/>
    </header>

      
      <div className='text'>
      <h1>Hi, Smith</h1>
      <h2>Welcome Back</h2>
    </div>
      
      

      <section className='white'>
        <div className='cat'>
      <p className='titulo'>Category</p>
        </div>
      <div className='categorias'>
        <section> <Boxes className='icon'/>
        <p>Settings</p>
        </section>
        <section> <Heart className='icon'/>
        <p>Heart</p>
        </section>
        <section> <Eye className='icon'/> 
        <p>Eyes</p></section>
      </div>

        <section className='doctor'>
          <div className='dr'>
            <h1>Dr. Jhon Smith</h1>
            <p>Pediatrician</p>
            <Baby className='baby'/>

          </div>

          <div className='dr2'>

          </div>
        </section>

      </section>
    </>
  )
}

export default App
