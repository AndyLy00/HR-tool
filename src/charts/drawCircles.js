import { scaleOrdinal } from 'd3';

const COLORS = [
    '#e3d8ff',
    '#bed3fe',
    '#bef0d2',
    '#f8d4c5',
    '#fdb4b3',
];

export const drawCircles = (context, width, height, nodes, sizeScale) => {

    const allGroups = [...new Set(nodes.map((d) => d.group))];
    const colorScale = scaleOrdinal()
        .domain(allGroups)
        .range(COLORS);

    context.clearRect(0, 0, width, height);

    nodes.forEach((node) => {
        if (node.x == null || node.y == null) {
            return;
        }

        const radius = sizeScale(node.value);

        node.x = Math.max(radius, Math.min(width - radius, node.x));
        node.y = Math.max(radius, Math.min(height - radius, node.y));

        context.beginPath();
        context.arc(node.x, node.y, radius, 0, 2 * Math.PI);
        context.fillStyle = colorScale(node.group);
        context.fill();
        context.closePath();

        context.fillStyle = 'white';
        context.font = `${Math.max(10, radius / 3)}px sans-serif`; // Adjust font size
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.fillText(node.location, node.x, node.y);
    });
};
