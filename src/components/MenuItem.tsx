import type { MenuItemType} from "../types"


type MenuItemProp = {
    item: MenuItemType,
    addItem:(item:MenuItemType)=> void
}


const MenuItem = ({ item ,addItem}: MenuItemProp) => {
    return (
        <>
            <button 
            className="border-2 border-teal-400  rounded-4xl hover:bg-teal-200 w-full p-3 flex justify-between"
            onClick={()=>addItem(item)}
            >
            
                <p>{item.name}</p>
                <p className="font-black">${item.price}</p>
            </button>
        </>
    )
}

export default MenuItem