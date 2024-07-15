import { Outlet } from "react-router-dom";
import Nav from "./Nav"
import NewNav from "./NewNav";

export default function Layout() {
    return (
        <div>
            <Nav />
            <Outlet />
        </div>
    )
}