import Header from "../../components/Header/Header.jsx";
import {useSelector} from "react-redux";
import {BsArrowUpRightCircle} from "react-icons/bs";
import "./Employees.scss";
import {useEffect, useState} from "react";

function Employees() {
        const applicants = useSelector(state => state.applicants);

        const [windowWidth, setWindowWidth] = useState(window.innerWidth);
        const [updatedApplicants, setUpdatedApplicants] = useState([]);

        useEffect(() => {
            const handleResize = () => {
                setWindowWidth(window.innerWidth);
            };
            window.addEventListener("resize", handleResize);
            return () => window.removeEventListener("resize", handleResize);
        }, []);

        const getInsertIndex = (width) => {
            if (width <= 1030) {
                return 0;
            } else if (width <= 1400) {
                return 1;
            } else if (width <= 1700) {
                return 2;
            }
            return 3;
        };

        useEffect(() => {
            const insertIndex = getInsertIndex(windowWidth);
            const newApplicants = [
                ...applicants.slice(0, insertIndex),
                { id: 0, name: '', job: '', status: '', image: '', mail: '', phone: '', experience: '', dateApplied: '' }, // Empty element
                ...applicants.slice(insertIndex),
            ];
            setUpdatedApplicants(newApplicants);
        }, [windowWidth, applicants]);

    return (
        <div className="workspace">
            <Header/>
            <div className="employees">
                {updatedApplicants.map((applicant) => {
                    return (
                        <div key={applicant.id}>
                            {applicant.id === 0 ? (
                                <div className="employee employee__quickActions">
                                    <div className="employeeBlockTitle">Quick Actions</div>
                                    <div className="employeeQuickActions">
                                        <div className="employeeQuickActions__element">
                                            <div className="employeeQuickActions__name">Shortlisted Candidates</div>
                                            <div className="employeeQuickActions__icon"><BsArrowUpRightCircle/>
                                            </div>
                                        </div>
                                        <div className="employeeQuickActions__element">
                                            <div className="employeeQuickActions__name">Upcoming Interviews</div>
                                            <div className="employeeQuickActions__icon"><BsArrowUpRightCircle/>
                                            </div>
                                        </div>
                                        <div className="employeeQuickActions__element">
                                            <div className="employeeQuickActions__name">Rejected Applications</div>
                                            <div className="employeeQuickActions__icon"><BsArrowUpRightCircle/>
                                            </div>
                                        </div>
                                        <div className="employeeQuickActions__element">
                                            <div className="employeeQuickActions__name">Review Reminders</div>
                                            <div className="employeeQuickActions__icon"><BsArrowUpRightCircle/>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="employee">
                                    <div className="employee__link"><BsArrowUpRightCircle color="#B9BBBE"/></div>
                                    <div className="employee__top">
                                        <img className="employee__avatar" src={applicant.image} alt="avatar"/>
                                        <div className="employee__name">{applicant.name}</div>
                                        <div className="employee__job">{applicant.job}</div>
                                        <div
                                            className={`employee__status employee__status--${applicant.status}`}>{applicant.status}</div>
                                    </div>
                                    <div className="employee__bottom">
                                        <div className="employee__info">
                                            <div className="employee__infoLine">
                                                <div className="employee__infoTitle">Mail</div>
                                                <div className="employee__infoData">{applicant.mail}</div>
                                            </div>
                                            <div className="employee__infoLine">
                                                <div className="employee__infoTitle">Phone</div>
                                                <div className="employee__infoData">{applicant.phone}</div>
                                            </div>
                                            <div className="employee__infoLine">
                                                <div className="employee__infoTitle">Experience</div>
                                                <div className="employee__infoData">{applicant.experience}</div>
                                            </div>
                                            <div className="employee__infoLine">
                                                <div className="employee__infoTitle">Applied on</div>
                                                <div className="employee__infoData">{applicant.dateApplied}</div>
                                            </div>
                                        </div>
                                        <button className="employee__button">Comments</button>
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default Employees;