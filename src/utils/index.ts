export function formatCurrency (coin:number){
    return new Intl.NumberFormat('en-US',{
        style:'currency',currency:'USD'
    }).format(coin)
}