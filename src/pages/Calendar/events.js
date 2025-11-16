const now = new Date();

export default [
    {
        id: 0,
        title: "All Day Event very long title",
        allDay: true,
        start: new Date(2025, 5, 8),
        end: new Date(2025, 5, 9),
        backgroundColor: '#fdb4b3',
        borderColor: '#fdb4b3',
        textColor: 'black'
    },
    {
        id: 1,
        title: "Long Event",
        start: new Date(2025, 5, 14),
        end: new Date(2025, 5, 17),
        backgroundColor: '#e3d8ff',
        borderColor: '#e3d8ff',
        textColor: 'black'
    },
    {
        id: 2,
        title: "DTS STARTS",
        start: new Date(2025, 5, 4),
        end: new Date(2025, 5, 11),
        backgroundColor: '#bef0d2',
        borderColor: '#bef0d2',
        textColor: 'black'
    },
    {
        id: 3,
        title: "DTS ENDS",
        start: new Date(2025, 5, 18),
        end: new Date(2025, 5, 25),
        backgroundColor: '#bed3fe',
        borderColor: '#bed3fe',
        textColor: 'black'
    },
    {
        id: 4,
        title: "Some Event",
        start: new Date(2025, 5, 13),
        end: new Date(2025, 5, 14),
        backgroundColor: '#f8d4c5',
        borderColor: '#f8d4c5',
        textColor: 'black'
    },
    {
        id: 5,
        title: "Conference",
        start: new Date(2025, 5, 6),
        end: new Date(2025, 5, 8),
        desc: "Big conference for important people",
        backgroundColor: '#bed3fe',
        borderColor: '#bed3fe',
        textColor: 'black'
    },
    {
        id: 6,
        title: "Meeting",
        start: new Date(2025, 5, 10, 10, 30),
        end: new Date(2025, 5, 10, 12, 30),
        desc: "Pre-meeting meeting, to prepare for the meeting",
        backgroundColor: '#fdb4b3',
        borderColor: '#fdb4b3',
        textColor: 'black'
    },
    {
        id: 7,
        title: "Lunch",
        start: new Date(2025, 5, 10, 12, 0),
        end: new Date(2025, 5, 10, 13, 0),
        desc: "Power lunch",
        backgroundColor: '#e3d8ff',
        borderColor: '#e3d8ff',
        textColor: 'black'
    },
    {
        id: 8,
        title: "Meeting",
        start: new Date(2025, 5, 10, 14, 0),
        end: new Date(2025, 5, 10, 15, 0),
        backgroundColor: '#bef0d2',
        borderColor: '#bef0d2',
        textColor: 'black'
    },
    {
        id: 9,
        title: "Happy Hour",
        start: new Date(2025, 5, 10, 17, 0),
        end: new Date(2025, 5, 10, 17, 30),
        desc: "Most important meal of the day",
        backgroundColor: '#f8d4c5',
        borderColor: '#f8d4c5',
        textColor: 'black'
    },
    {
        id: 10,
        title: "Dinner",
        start: new Date(2025, 5, 10, 20, 0),
        end: new Date(2025, 5, 10, 21, 0),
        backgroundColor: '#bed3fe',
        borderColor: '#bed3fe',
        textColor: 'black'
    },
    {
        id: 11,
        title: "Planning Meeting with Paige",
        start: new Date(2025, 5, 11, 8, 0),
        end: new Date(2025, 5, 11, 10, 30),
        backgroundColor: '#bef0d2',
        borderColor: '#bef0d2',
        textColor: 'black'
    },
    {
        id: 11.1,
        title: "Inconvenient Conference Call",
        start: new Date(2025, 5, 11, 9, 30),
        end: new Date(2025, 5, 11, 12, 0),
        backgroundColor: '#fdb4b3',
        borderColor: '#fdb4b3',
        textColor: 'black'
    },
    {
        id: 11.2,
        title: "Project Kickoff - Lou's Shoes",
        start: new Date(2025, 5, 11, 11, 30),
        end: new Date(2025, 5, 11, 14, 0),
        backgroundColor: '#f8d4c5',
        borderColor: '#f8d4c5',
        textColor: 'black'
    },
    {
        id: 11.3,
        title: "Quote Follow-up - Tea by Tina",
        start: new Date(2025, 5, 11, 15, 30),
        end: new Date(2025, 5, 11, 16, 0),
        backgroundColor: '#e3d8ff',
        borderColor: '#e3d8ff',
        textColor: 'black'
    },
    {
        id: 12,
        title: "Late Night Event",
        start: new Date(2025, 5, 15, 19, 30),
        end: new Date(2025, 5, 16, 2, 0),
        backgroundColor: '#bed3fe',
        borderColor: '#bed3fe',
        textColor: 'black'
    },
    {
        id: 12.5,
        title: "Late Same Night Event",
        start: new Date(2025, 5, 15, 19, 30),
        end: new Date(2025, 5, 15, 23, 30),
        backgroundColor: '#fdb4b3',
        borderColor: '#fdb4b3',
        textColor: 'black'
    },
    {
        id: 13,
        title: "Multi-day Event",
        start: new Date(2025, 5, 20, 19, 30),
        end: new Date(2025, 5, 22, 2, 0),
        backgroundColor: '#bef0d2',
        borderColor: '#bef0d2',
        textColor: 'black'
    },
    {
        id: 14,
        title: "Today",
        start: new Date(new Date().setHours(new Date().getHours() - 3)),
        end: new Date(new Date().setHours(new Date().getHours() + 3)),
        backgroundColor: '#e3d8ff',
        borderColor: '#e3d8ff',
        textColor: 'black'
    },
    {
        id: 15,
        title: "Point in Time Event",
        start: now,
        end: now,
        backgroundColor: '#bed3fe',
        borderColor: '#bed3fe',
        textColor: 'black'
    },
    {
        id: 16,
        title: "Video Record",
        start: new Date(2025, 5, 12, 15, 30),
        end: new Date(2025, 5, 12, 19, 0),
        backgroundColor: '#f8d4c5',
        borderColor: '#f8d4c5',
        textColor: 'black'
    },
    {
        id: 17,
        title: "Dutch Song Producing",
        start: new Date(2025, 5, 12, 16, 30),
        end: new Date(2025, 5, 12, 20, 0),
        backgroundColor: '#e3d8ff',
        borderColor: '#e3d8ff',
        textColor: 'black'
    },
    {
        id: 18,
        title: "Itaewon Halloween Meeting",
        start: new Date(2025, 5, 12, 16, 30),
        end: new Date(2025, 5, 12, 17, 30),
        backgroundColor: '#bef0d2',
        borderColor: '#bef0d2',
        textColor: 'black'
    },
    {
        id: 19,
        title: "Online Coding Test",
        start: new Date(2025, 5, 12, 17, 30),
        end: new Date(2025, 5, 12, 20, 30),
        backgroundColor: '#bed3fe',
        borderColor: '#bed3fe',
        textColor: 'black'
    },
    {
        id: 20,
        title: "An overlapped Event",
        start: new Date(2025, 5, 12, 17, 0),
        end: new Date(2025, 5, 12, 18, 30),
        backgroundColor: '#fdb4b3',
        borderColor: '#fdb4b3',
        textColor: 'black'
    },
    {
        id: 21,
        title: "Phone Interview",
        start: new Date(2025, 5, 12, 17, 0),
        end: new Date(2025, 5, 12, 18, 30),
        backgroundColor: '#f8d4c5',
        borderColor: '#f8d4c5',
        textColor: 'black'
    },
    {
        id: 22,
        title: "Cooking Class",
        start: new Date(2025, 5, 12, 17, 30),
        end: new Date(2025, 5, 12, 19, 0),
        backgroundColor: '#e3d8ff',
        borderColor: '#e3d8ff',
        textColor: 'black'
    },
    {
        id: 23,
        title: "Go to the gym",
        start: new Date(2025, 5, 12, 18, 30),
        end: new Date(2025, 5, 12, 20, 0),
        backgroundColor: '#bef0d2',
        borderColor: '#bef0d2',
        textColor: 'black'
    }
];
