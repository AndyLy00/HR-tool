import {BsDoorClosedFill} from "react-icons/bs";
import {BsFillGearFill} from "react-icons/bs";
import {BsCurrencyExchange} from "react-icons/bs";
import {BsFillPeopleFill} from "react-icons/bs";
import {BsFillGridFill} from "react-icons/bs";
import {BsBarChartFill} from "react-icons/bs";
import {BsCalendar2WeekFill} from "react-icons/bs";
import {BsFillEmojiLaughingFill} from "react-icons/bs";
import {BsFillFileEarmarkFill} from "react-icons/bs";
import "./SideBar.scss";
import {useSelector} from 'react-redux';
import {NavLink} from "react-router";

import { BsCardImage } from "react-icons/bs";
import { BsBookmarkCheckFill } from "react-icons/bs";
import { BsChatLeftDotsFill } from "react-icons/bs";

// import { updateUser } from '../../store/userSlice.js';
// import { updateCompany } from '../../store/companySlice.js';


function SideBar() {
    const user = useSelector(state => state.user);
    const company = useSelector(state => state.company);
    // const dispatch = useDispatch();

    return (
        <div className="side-bar">
            <div className="side-bar__top">
                <div className="side-bar__logo">
                    <img src={company.logo} alt=""/>
                </div>
                <div className="side-bar__user">
                    <img src={user.avatar} alt=""/>
                    <div className="user-info">
                        <div className="user-info__name">{user.name}</div>
                        <div className="user-info__job">{user.position}</div>
                    </div>
                </div>
                <div className="side-bar__nav">
                    <NavLink to="/"
                             className={({isActive}) => isActive ? "nav-element nav-element--active" : "nav-element"}><BsFillGridFill
                        color="#e3d8ff"/><span>Dashboard</span></NavLink>
                    <NavLink to="/Employees"
                             className={({isActive}) => isActive ? "nav-element nav-element--active" : "nav-element"}><BsFillPeopleFill
                        color="#bed3fe"/><span>Employees</span></NavLink>
                    {/*<NavLink to="/Finance"*/}
                    {/*         className={({isActive}) => isActive ? "nav-element nav-element--active" : "nav-element"}><BsCurrencyExchange*/}
                    {/*    color="#bef0d2"/><span>Finance</span></NavLink>*/}
                    {/*<NavLink to="/Recruitment"*/}
                    {/*         className={({isActive}) => isActive ? "nav-element nav-element--active" : "nav-element"}><BsBarChartFill*/}
                    {/*    color="#f8d4c5"/><span>Recruitment</span></NavLink>*/}

                    {/*<Link >Org Structure</Link >*/}
                    {/*<Link >My Team</Link >*/}

                    <NavLink to="/Gallery"
                             className={({isActive}) => isActive ? "nav-element nav-element--active" : "nav-element"}><BsCardImage
                        color="#bef0d2"/><span>Gallery</span></NavLink>
                    <NavLink to="/Calendar"
                             className={({isActive}) => isActive ? "nav-element nav-element--active" : "nav-element"}><BsCalendar2WeekFill
                        color="#f8d4c5"/><span>Calendar</span></NavLink>
                    <NavLink to="/Task Manager"
                             className={({isActive}) => isActive ? "nav-element nav-element--active" : "nav-element"}><BsBookmarkCheckFill
                        color="#fdb4b3"/><span>Task Manager</span></NavLink>
                    <NavLink to="/Chat"
                             className={({isActive}) => isActive ? "nav-element nav-element--active" : "nav-element"}><BsChatLeftDotsFill
                        color="#e3d8ff"/><span>Chat</span></NavLink>

                    <NavLink to="/InsideNews"
                             className={({isActive}) => isActive ? "nav-element nav-element--active" : "nav-element"}><BsCalendar2WeekFill
                        color="#bed3fe"/><span>Inside News</span></NavLink>
                    <NavLink to="/Documents"
                             className={({isActive}) => isActive ? "nav-element nav-element--active" : "nav-element"}><BsFillFileEarmarkFill
                        color="#bef0d2"/><span>Documents</span></NavLink>
                    <NavLink to="/Settings"
                             className={({isActive}) => isActive ? "nav-element nav-element--active" : "nav-element"}><BsFillGearFill
                        color="#f8d4c5"/><span>Settings</span></NavLink>
                    {/*<NavLink to="/MyProfile"*/}
                    {/*         className={({isActive}) => isActive ? "nav-element nav-element--active" : "nav-element"}><BsFillEmojiLaughingFill*/}
                    {/*    color="#bef0d2"/><span>My Profile</span></NavLink>*/}
                </div>
            </div>
            <div className="side-bar__top">
                <div className="side-bar__log-out">
                    <div><BsDoorClosedFill color="#B9BBBE"/>Log Out</div>
                </div>
            </div>
        </div>
    );
}

export default SideBar;