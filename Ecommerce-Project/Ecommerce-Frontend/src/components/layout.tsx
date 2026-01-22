import {Outlet} from 'react-router-dom'
export default function Layout(){
    return(
        <>
        <header>This is header</header>
        <main>
            <Outlet/>
        </main>
        <footer>This is Footer</footer>
        </>
    )
}