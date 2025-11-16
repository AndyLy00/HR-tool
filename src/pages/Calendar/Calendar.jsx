import Header from "../../components/Header/Header.jsx";
import "./Calendar.scss";

import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import events from "./events";

function Calendar() {
    let firstDay = 1;

    return (
        <div className="workspace">
            <Header/>
            <div className="dashboard__element fullCalendar" style={{height:'100%'}}>
                <FullCalendar
                    defaultView="dayGridMonth"
                    firstDay={firstDay}
                    locale="en"
                    header={{
                        left: "prev,next",
                        center: "title",
                        right: "dayGridMonth,timeGridWeek,timeGridDay"
                    }}
                    themeSystem="Simplex"
                    plugins={[dayGridPlugin]}
                    events={events}
                />
            </div>
        </div>
    );
}

export default Calendar;