
import {BrowserRouter,Routes,Route,Link} from "react-router-dom";
import List from "./pages/List";
import Form from "./pages/Form";
import View from "./pages/View";

export default function App(){
  return(
    <BrowserRouter>
      <nav className="nav">User Management</nav>
      <Routes>
        <Route path="/" element={<List/>}/>
        <Route path="/add" element={<Form/>}/>
        <Route path="/edit/:id" element={<Form/>}/>
        <Route path="/view/:id" element={<View/>}/>
      </Routes>
    </BrowserRouter>
  );
}
