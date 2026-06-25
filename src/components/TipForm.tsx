const tipOptions = [
  {
    id: 'tip-10',
    value: .10,
    label: '10%'
  },
  {
    id: 'tip-20',
    value: .20,
    label: '20%'
  },
  {
    id: 'tip-50',
    value: .50,
    label: '50%'
  },
]

type TipFormTypes={
    setTip: React.Dispatch<React.SetStateAction<number>>,
    tip:number
}

const TipForm = ({setTip,tip}:TipFormTypes) => {
  return (
    <div>
        <h3 className="font-black text-2xl">Propina:</h3>
        <form>
            {tipOptions.map((sel)=>(
                 <div className="flex gap-2" key={sel.id}>
                    <label htmlFor={sel.id}>{sel.label}</label>
                    <input
                        id={sel.id}
                        type="radio"
                        name="tip"
                        value={sel.value}
                        onChange={e=> setTip(+e.target.value)}
                        checked={sel.value===tip}
                    />
                 </div>
            ))}
           
        </form>
    </div>
  )
}

export default TipForm