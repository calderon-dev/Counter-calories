import { useState } from "react"
import type { MenuItemType, OrderItem } from "../types"

export default function useOrder() {

    const [order, setOrder] = useState<OrderItem[]>([])
    const [tip,setTip]= useState<number>(0)
    

    const addItem = (item: MenuItemType) => {

        const itemRepeat = order.find(orderItem => orderItem.id === item.id)

        if (itemRepeat) {
            const updateOrder = order.map(orderItem=> orderItem.id === item.id ? {...orderItem,quantity:orderItem.quantity+1} :orderItem)
            setOrder(updateOrder)
        } else {
            const newItem = { ...item, quantity: 1 }
            setOrder([...order, newItem])
        }
    }

    const removeItem = (id : MenuItemType['id'])=>{
        setOrder(order.filter(item=>item.id !==id))
        
    }

    const sendOnder = ()=>{
        setOrder([])
        setTip(0)
    }



    return {
        addItem,
        order,
        removeItem,
        tip,
        setTip,
        sendOnder
    }
}