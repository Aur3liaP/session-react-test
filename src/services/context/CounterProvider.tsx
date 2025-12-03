import { createContext, useState, type ReactNode } from "react";


interface ICounterContext{
    children : ReactNode
}

interface IContext{
    counter : number
    increment:() => void
}

const CounterContext = createContext<IContext>({
    counter : 0,
    increment : () => {}
})

export function CounterProvider({children}: ICounterContext) {
    const [counter, setCounter] = useState<number>(() => {
        const savedCounter = localStorage.getItem('counter');
        return savedCounter !== null ? Number(JSON.parse(savedCounter)) : 0;
    });

    function increment() {
        setCounter(counter + 1)
        localStorage.setItem('counter', JSON.stringify(counter + 1))
    }

  return (
<CounterContext.Provider value={{counter, increment}}> {/* .Provider plus obligatiore depuis react 19 */}
    {children}
</CounterContext.Provider>
)
}

export default CounterContext;

// dans composant appelé :
// const {counter, increment} = useContext(CounterContext);

// Dans app : 
// <CounterProvider>
//     <BrowserRouter>
//         <Routes>
//             <Route path="/medias" element={<Medias/>}/>
//         </Routes>
//     </BrowserRouter>
// </CounterProvider>