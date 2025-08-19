import './App.css'
import Navigation from "./components/Navigation.tsx";
import Body from "./components/Body.tsx";


function App() {

    return (
        <div className={'app'}>
            <Navigation/>
            <Body/>
        </div>
    )
}
// smittercontext компонент с обяз атрибутом value
export default App