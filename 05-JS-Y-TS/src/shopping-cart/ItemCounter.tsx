import { useState } from "react";

import './ItemCounter.css';

interface Props {
    name: string;
    quantity: number;
}

export const ItemCounter = ({ name, quantity }: Props) => {
    const [count, setCount] = useState(quantity);

    const handleAdd = () => {
        setCount(count + 1)
        console.log(`Adding count to ${name}`)
    }
    const handleSubstract = () => {
        if (count <= 1) return;
        setCount(count - 1)
        console.log(`Substracting count to ${name}`)

    }

    return (
        <section className="item-row">

            <span className="product-name" style={{ color: count === 1 ? 'red' : 'black' }}>{name}</span>

            <button
                onClick={handleSubstract}
            >-1</button>
            <span>{count}</span>
            <button
                onClick={handleAdd}
            >+1</button>
        </section>
    )
}
