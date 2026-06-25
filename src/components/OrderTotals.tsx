import { useMemo } from "react"
import type { OrderItem } from "../types"
import { formatCurrency } from "../utils"

type OrderTotalTypes={
    order: OrderItem[]
    tip:number,
    sendOrder:()=> void
}

const OrderTotals = ({order,tip,sendOrder}:OrderTotalTypes) => {

    const subtotalAmount=useMemo(()=>order.reduce((total,item)=> total +(item.quantity*item.price),0),[order])
    const tipAmount = useMemo(()=> subtotalAmount * tip,[tip,order])
    const TotalAmount = useMemo(()=>subtotalAmount + tipAmount,[tip,order])

  return (
    <>
        <div className="space-y-3">
            <h2 className="font-black text-2xl ">Totales y propinas</h2>
            <p>Subtotal a Pagar:
                <span className="font-bold"> {formatCurrency(subtotalAmount)}</span>
            </p>
            <p>Propina:
                <span className="font-bold"> {formatCurrency(tipAmount)}</span>
            </p>
            <p>Total a Pagar:
                <span className="font-bold"> {formatCurrency(TotalAmount)}</span>
            </p>
        </div>

            <button
            className="w-full bg-black p-3 uppercase text-white font-bold mt-10 disabled:opacity-10"
            disabled={TotalAmount === 0}
            onClick={sendOrder}
        >
            Guardar Orden
        </button>
    </>
  )
}

export default OrderTotals