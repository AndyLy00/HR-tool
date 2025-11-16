import { useState } from 'react';
import './TaskManager.scss';
import Header from '../../components/Header/Header.jsx';

const initialData = {
    lanes: [
        {
            id: "PLANNED",
            nr: 1,
            title: "Planned Tasks",
            label: "4 tasks",
            cards: [
                {
                    id: "Plan1",
                    title: "Set up project repository",
                    label: "30 mins",
                    description: "Initialize Git repository and set up branching strategy"
                },
                {
                    id: "Plan2",
                    title: "Define API contract",
                    label: "1 hour",
                    description: "Create OpenAPI specification for backend services"
                },
                {
                    id: "Plan3",
                    title: "Design database schema",
                    label: "2 hours",
                    description: "Prepare ER diagram and table structure for PostgreSQL"
                },
                {
                    id: "Plan4",
                    title: "Write project documentation",
                    label: "1.5 hours",
                    description: "Create README, contribution guide, and code style guidelines"
                }
            ]
        },
        {
            id: "WIP",
            nr: 2,
            title: "Work In Progress",
            label: "2 tasks",
            cards: [
                {
                    id: "Wip1",
                    title: "Develop user authentication module",
                    label: "3 hours",
                    description: "Implement login, registration, and JWT token management"
                },
                {
                    id: "Wip2",
                    title: "Build landing page UI",
                    label: "4 hours",
                    description: "Design and develop responsive landing page using React"
                }
            ]
        },
        {
            id: "BLOCKED",
            nr: 3,
            title: "Blocked",
            label: "1 task",
            cards: [
                {
                    id: "Blocked1",
                    title: "Integrate payment gateway",
                    label: "Waiting on client API keys",
                    description: "Blocked until client provides Stripe credentials"
                }
            ]
        },
        {
            id: "REPEAT",
            nr: 4,
            title: "Repeat",
            label: "1 task",
            cards: [
                {
                    id: "Repeat1",
                    title: "Daily stand-up meeting",
                    label: "15 mins",
                    description: "Team sync to discuss progress, blockers, and daily goals"
                }
            ]
        },
        {
            id: "COMPLETED",
            nr: 5,
            title: "Completed",
            label: "2 tasks",
            cards: [
                {
                    id: "Completed1",
                    title: "Set up CI/CD pipeline",
                    label: "Completed",
                    description: "Configured automated build and deployment with GitHub Actions"
                },
                {
                    id: "Completed2",
                    title: "Codebase linting setup",
                    label: "Completed",
                    description: "Integrated ESLint and Prettier with project"
                }
            ]
        }
    ]
};

const TaskManager = () => {
    const [boardData, setBoardData] = useState(initialData);
    const [draggedCard, setDraggedCard] = useState(null);

    const handleDragStart = (card, sourceLaneId) => {
        console.log('Drag started:', card.title);
        setDraggedCard({ card, sourceLaneId });
    };

    const handleDrop = (targetLaneId) => {
        if (!draggedCard) return;

        const { card, sourceLaneId } = draggedCard;

        if (sourceLaneId === targetLaneId) return;

        setBoardData(prevData => {
            const newLanes = prevData.lanes.map(lane => {
                if (lane.id === sourceLaneId) {
                    return { ...lane, cards: lane.cards.filter(c => c.id !== card.id) };
                } else if (lane.id === targetLaneId) {
                    return { ...lane, cards: [...lane.cards, card] };
                }
                return lane;
            });
            return { lanes: newLanes };
        });

        console.log(`Moved card "${card.title}" from ${sourceLaneId} to ${targetLaneId}`);
        setDraggedCard(null);
    };

    const addCard = (laneId) => {
        const newCard = {
            id: Date.now().toString(),
            title: 'New Task',
            label: '15 mins',
            description: 'Task Description',
            cardStyle: { width: 270, maxWidth: 270, margin: 'auto', marginBottom: 5 }
        };

        setBoardData(prevData => {
            const newLanes = prevData.lanes.map(lane => {
                if (lane.id === laneId) {
                    return { ...lane, cards: [...lane.cards, newCard] };
                }
                return lane;
            });
            return { lanes: newLanes };
        });
    };

    return (
        <div className="workspace">
            <Header/>
            <div className="dashboard__element taskManager">
                <div className="board">
                    {boardData.lanes.map((lane) => {
                        const random = Math.floor(lane.nr);
                        return (
                            <div
                                key={lane.id}
                                className={`lane bg-random-${random}`}
                                style={lane.style}
                                onDragOver={(e) => e.preventDefault()}
                                onDrop={() => handleDrop(lane.id)}
                            >
                                <div className="lane-header">
                                    <div>
                                        <h4>{lane.title}</h4>
                                        <span>{lane.label}</span>
                                    </div>
                                    <button className="hirringApplications__share" onClick={() => addCard(lane.id)}>+ Add Card</button>
                                </div>
                                {lane.cards.map(card => (
                                    <div
                                        key={card.id}
                                        className="card"
                                        draggable
                                        style={card.cardStyle}
                                        onDragStart={() => handleDragStart(card, lane.id)}
                                    >
                                        <h5>{card.title}</h5>
                                        <p>{card.label}</p>
                                        <p>{card.description}</p>
                                    </div>
                                ))}
                            </div>
                        )
                        }
                    )}
                </div>
            </div>
        </div>
    );
};

export default TaskManager;
