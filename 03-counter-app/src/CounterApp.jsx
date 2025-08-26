import PropTypes from 'prop-types'
import { useState } from 'react';

const CounterApp = ({ value }) => {

    const [count, setCount] = useState(value)

    const handleAdd = () => {
        setCount(count + 1)
       // console.log("+1")
    }

    const handleReset = () => {
        setCount(value)
        console.log("Resetting Counter...")
    }

    const handleSubstract = () => {
        setCount(count - 1)
    }

    return (
        <>
            <h1>CounterApp</h1>
            <h2> {count} </h2>
            <button onClick={handleAdd}> Add +1 </button>
            <button onClick={handleSubstract}> Substract -1 </button>
            <button onClick={handleReset}> Reset </button>
        </>
    )
}

CounterApp.propTypes = {
    value: PropTypes.number.isRequired
}

CounterApp.defaultProps = {
    value: 0
}

export default CounterApp