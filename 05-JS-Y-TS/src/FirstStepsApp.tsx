import { ItemCounter } from "./shopping-cart/ItemCounter";

interface ItemInCart {
  productName: string,
  quantity: number
}

const itemsInCart: ItemInCart[] = [
  { productName: 'Pro', quantity: 2 },
  { productName: 'Mid', quantity: 3 },
  { productName: 'Basic', quantity: 5 }
]

export function FirstStepsApp() {
  return (
    <>
    <h1>Items In Cart</h1>
      {itemsInCart.map(({productName, quantity}) => (
        <ItemCounter key={productName} name={productName} quantity={ quantity } />
      ))}
    </>
  )
}
