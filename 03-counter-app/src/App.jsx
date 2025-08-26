import CounterApp from "./CounterApp";
import { FirstApp } from "./FirstApp"

export function App() {
    return (
        <>
            {/* <FirstApp /> */}
            <CounterApp value={ 0 } />
        </>
    );
}