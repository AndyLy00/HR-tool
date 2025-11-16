import './App.scss'
import Dashboard from "./pages/Dashboard/Dashboard.jsx";
import SideBar from "./components/SideBar/SideBar.jsx";
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import {Provider} from 'react-redux'
import globalStore from './store/GlobalRedux.js'
import Employees from "./pages/Employees/Employees.jsx";
import Gallery from "./pages/Gallery/Gallery.jsx";
import Calendar from "./pages/Calendar/Calendar.jsx";
import TaskManager from "./pages/TaskManager/TaskManager.jsx";
import Chat from "./pages/Chat/Chat.jsx";
import NotFound from "./pages/NotFound/NotFound.jsx";

function App() {


    return (
        <>
            <Provider store={globalStore}>
                <Router>
                    <div className="appContainer">
                        <SideBar/>
                        <Routes>
                            <Route path="/" element={<Dashboard/>}/>
                            <Route path="/Employees" element={<Employees/>}/>
                            <Route path="/Gallery" element={<Gallery/>}/>
                            <Route path="/Calendar" element={<Calendar/>}/>
                            <Route path="/Task Manager" element={<TaskManager/>}/>
                            <Route path="/Chat" element={<Chat/>}/>
                            <Route path="*" element={<NotFound />}/>
                        </Routes>
                    </div>
                </Router>
            </Provider>
        </>
    )
}

export default App
