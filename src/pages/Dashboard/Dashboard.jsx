import "./Dashboard.scss";
import Header from "../../components/Header/Header.jsx";
import { BsPersonRaisedHand } from "react-icons/bs";
import { BsArrowUpRightCircle } from "react-icons/bs";
import { BsCalendar2Week } from "react-icons/bs";
import { BsSearchHeart } from "react-icons/bs";
import { BsPatchQuestion } from "react-icons/bs";
import {useSelector} from "react-redux";
import {CirclePacking} from "../../charts/CirclePacking.jsx";
import { BsFilePersonFill } from "react-icons/bs";
import { BsCreditCard2BackFill } from "react-icons/bs";
import { BsFillShieldFill } from "react-icons/bs";
import { BsDisplay } from "react-icons/bs";
import { BsCash } from "react-icons/bs";
import { BsBoxes } from "react-icons/bs";

function Dashboard() {
    const applicants = useSelector(state => state.applicants);
    const newsEvents = useSelector(state => state.newsEvents);

    const monthNames = [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];

    const data = [
        { id: 1, group: 'team5', value: 5, location: "US" },
        { id: 2, group: 'team4', value: 4, location: "Remote" },
        { id: 3, group: 'team2', value: 2, location: "Moldova" },
        { id: 4, group: 'team1', value: 1, location: "Romania" },
        { id: 5, group: 'team3', value: 3, location: "England" },
    ];

    return (
        <div className="workspace">
            <Header/>
            <div className="dashboard">
                <div className="dashboard__firstRow">
                    <div className="dashboard__element dashboard__element--1">
                        <div className="dashboardStatistics">
                            <div className="dashboardStatistics__top">
                                <div className="dashboardStatistics__icon"><BsPersonRaisedHand color="#000000"/></div>
                                <div className="dashboardStatistics__link"><BsArrowUpRightCircle color="#B9BBBE"/></div>
                            </div>
                            <div className="dashboardStatistics__title">Total Employees</div>
                        </div>
                        <div className="dashboardStatistics__number">
                            289
                        </div>
                    </div>
                    <div className="dashboard__element dashboard__element--2">
                        <div className="dashboardStatistics">
                            <div className="dashboardStatistics__top">
                                <div className="dashboardStatistics__icon"><BsCalendar2Week color="#000000"/></div>
                                <div className="dashboardStatistics__link"><BsArrowUpRightCircle color="#B9BBBE"/></div>
                            </div>
                            <div className="dashboardStatistics__title">On Leave</div>
                        </div>
                        <div className="dashboardStatistics__number">
                        08
                        </div>
                    </div>
                    <div className="dashboard__element dashboard__element--3">
                        <div className="dashboardStatistics">
                            <div className="dashboardStatistics__top">
                                <div className="dashboardStatistics__icon"><BsSearchHeart color="#000000"/></div>
                                <div className="dashboardStatistics__link"><BsArrowUpRightCircle color="#B9BBBE"/></div>
                            </div>
                            <div className="dashboardStatistics__title">Hiring Roles</div>
                        </div>
                        <div className="dashboardStatistics__number">
                            03
                        </div>
                    </div>
                    <div className="dashboard__element dashboard__element--4">
                        <div className="dashboardStatistics">
                            <div className="dashboardStatistics__top">
                                <div className="dashboardStatistics__icon"><BsPatchQuestion color="#000000"/></div>
                                <div className="dashboardStatistics__link"><BsArrowUpRightCircle color="#B9BBBE"/></div>
                            </div>
                            <div className="dashboardStatistics__title">Requests</div>
                        </div>
                        <div className="dashboardStatistics__number">
                            28
                        </div>
                    </div>
                </div>

                <div className="dashboard__secondRow">
                    <div className="dashboard__firstColumn">
                        <div className="dashboard__element dashboard__element--5">
                            <CirclePacking data={data}/>
                        </div>
                        <div className="dashboard__element dashboard__element--6 hirringApplications">
                            <div className="hirringApplications__top">
                                <div className="dashboardBlockTitle hirringApplications__title">Hiring Applications</div>
                                <button className="hirringApplications__share">Share</button>
                            </div>
                            <div className="hirringApplications__list">
                                { applicants.slice(0, 10).map((applicant) => {
                                    const random = Math.floor(Math.random() * 5) + 1;
                                    return (
                                        <div className="hirringApplications__applicant" key={applicant.id}>
                                            <img className="hirringApplications__avatar" src={applicant.image} alt="avatar" />
                                            <div className="hirringApplications__applicantInfo">
                                                <div className="hirringApplications__name">{applicant.name}</div>
                                                <div className="hirringApplications__location">{applicant.location}</div>
                                            </div>
                                            <div className={`bg-random-${random} hirringApplications__job`}>
                                                {applicant.job}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    <div className="dashboard__secondColumn">
                        <div className="dashboard__element dashboard__element--7">
                            <div className="newsEvents__top">
                                <div className="dashboardBlockTitle newsEvents__title">News & Events</div>
                                <div className="newsEvents__link"><BsArrowUpRightCircle/></div>
                            </div>
                            <div className="newsEvents__list">
                                {newsEvents.map((event) => {
                                    const random = Math.floor(Math.random() * 5) + 1;
                                    const date = new Date(event.date);
                                    return (
                                        <div className="newsEvents__element" key={event.id}>
                                            <div className={`bg-random-${random} newsEvents__data`}>
                                                <div className="newsEvents__number">{date.getDate()}</div>
                                                <div className="newsEvents__month">{monthNames[date.getMonth()]}</div>
                                            </div>
                                            <div className="newsEvents__info">
                                                <div className="newsEvents__title">{event.title}</div>
                                                <div className="newsEvents__description">{event.description}</div>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                        <div className="dashboard__miniRow">
                            <div className="dashboard__element dashboard__element--8">
                                <div className="dashboardBlockTitle hirringUpdates__title">Hiring Updates</div>
                                <div className="hirringUpdates">
                                    <div className="hirringUpdates__element">
                                        <div className="hirringUpdates__name">Shortlisted Candidates</div>
                                        <div className="hirringUpdates__icon"><BsArrowUpRightCircle/>
                                        </div>
                                    </div>
                                    <div className="hirringUpdates__element">
                                        <div className="hirringUpdates__name">Upcoming Interviews</div>
                                        <div className="hirringUpdates__icon"><BsArrowUpRightCircle/>
                                        </div>
                                    </div>
                                    <div className="hirringUpdates__element">
                                        <div className="hirringUpdates__name">Rejected Applications</div>
                                        <div className="hirringUpdates__icon"><BsArrowUpRightCircle/>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="dashboard__element dashboard__element--9">
                                <div className="dashboardBlockTitle quickActions__title">Quick Actions</div>
                                <div className="quickActions">
                                    <div className="quickActions__element">
                                        <div className="quickActions__icon"><BsFilePersonFill color="#fdb4b3"/></div>
                                        <div className="quickActions__text">Contacts</div>
                                    </div>
                                    <div className="quickActions__element">
                                        <div className="quickActions__icon"><BsCreditCard2BackFill color="#fdb4b3"/></div>
                                        <div className="quickActions__text">Payments</div>
                                    </div>
                                    <div className="quickActions__element">
                                        <div className="quickActions__icon"><BsFillShieldFill color="#fdb4b3"/></div>
                                        <div className="quickActions__text">Security</div>
                                    </div>
                                    <div className="quickActions__element">
                                        <div className="quickActions__icon"><BsDisplay color="#fdb4b3"/></div>
                                        <div className="quickActions__text">IT support</div>
                                    </div>
                                    <div className="quickActions__element">
                                        <div className="quickActions__icon"><BsCash color="#fdb4b3"/></div>
                                        <div className="quickActions__text">PSA</div>
                                    </div>
                                    <div className="quickActions__element">
                                        <div className="quickActions__icon"><BsBoxes color="#fdb4b3"/></div>
                                        <div className="quickActions__text">Integration</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}


export default Dashboard;