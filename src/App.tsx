

import './App.css'
import MenuItem from './components/MenuItem.tsx'
import OrderContent from './components/OrderContent.tsx'
import OrderTotals from './components/OrderTotals.tsx'
import TipForm from './components/TipForm.tsx'
import { menuItems as menuItemDB } from './data/db'
import useOrder from './hook/useOder.tsx'

function App() {

  // 2. ESTADO Y LÓGICA: Extraemos las funciones y variables del Custom Hook
  // Nota: Se corrigió 'sendOnder' a 'sendOrder' para mantener consistencia


  const { addItem, order, removeItem, tip, setTip, sendOnder } = useOrder()


  return (
    <>
      <header className="bg-teal-400 py-5">
        <h1 className="text-center text-4xl font-black">Calculadora de Propinas y Consumos</h1>
      </header>

      <main className="max-w-7xl mx-auto py-20 grid md:grid-cols-2">
        <div>
          <h2 className='text-4xl font-black'>Menu</h2>
          <div className='space-y-3 mt-5 p-2'>

            {menuItemDB.map(item => (
              <MenuItem
                key={item.id}
                item={item}
                addItem={addItem}
              />
            ))}
          </div>
        </div>
        <div className="border border-dashed border-slate-300 p-5 rounded-lg space-y-10">
          {order.length > 0 ?
            (<>
              <OrderContent
                order={order}
                removeItem={removeItem}
              />
              <TipForm
                setTip={setTip}
                tip={tip}
              />
              <OrderTotals
                order={order}
                tip={tip}
                sendOrder={sendOnder}
              />
            </>
            ) : (<p className="text-center">La Orden esta vacía</p> )
          }

        </div>

      </main>
    </>
  )
}

export default App
