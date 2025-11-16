import * as d3 from 'd3';
import {useEffect, useRef, useState} from 'react';
import PropTypes from 'prop-types';
import { drawCircles } from './drawCircles';

export const CirclePacking = ({ data }) => {
    const canvasRef = useRef(null);
    const [hoveredNode, setHoveredNode] = useState(null);
    const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const canvas = canvasRef.current;
        const context = canvas?.getContext('2d');
        if (!context) return;

        const resizeCanvas = () => {
            const width = canvas.parentElement.offsetWidth;
            const height = canvas.parentElement.offsetHeight;
            canvas.width = width;
            canvas.height = height;

            let BUBBLE_MIN_SIZE = 50;
            let BUBBLE_MAX_SIZE = 80;

            console.log(height)

            if (height < 200) {
                BUBBLE_MIN_SIZE = 30;
                BUBBLE_MAX_SIZE = 50;
            }

            const nodes = data.map((d) => ({ ...d }));
            const [min, max] = d3.extent(nodes.map((d) => d.value));
            const sizeScale = d3.scaleSqrt()
                .domain([min, max])
                .range([BUBBLE_MIN_SIZE, BUBBLE_MAX_SIZE]);

            d3.forceSimulation(nodes)
                .force('collide', d3.forceCollide().radius((node) => sizeScale(node.value) + 1))
                .force('charge', d3.forceManyBody().strength(80))
                .force('center', d3.forceCenter(width / 2, height / 2))
                .on('tick', () => {
                    drawCircles(context, width, height, nodes, sizeScale);
                });

            canvas.addEventListener('mousemove', (event) => {
                const canvasRect = canvas.getBoundingClientRect();
                const mouseX = event.clientX - canvasRect.left;
                const mouseY = event.clientY - canvasRect.top;

                const hovered = nodes.find((node) => {
                    const dx = mouseX - node.x;
                    const dy = mouseY - node.y;
                    return Math.sqrt(dx * dx + dy * dy) < sizeScale(node.value);
                });

                if (hovered) {
                    setHoveredNode(hovered);
                    setTooltipPosition({ x: mouseX, y: mouseY });
                } else {
                    setHoveredNode(null);
                }
            });
            return () => canvas.removeEventListener('mousemove', () => {});
        };
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        return () => window.removeEventListener('resize', resizeCanvas);
    }, [data]);

    return (
        <div style={{ width: '100%', height: '100%', position: 'relative' }}>
            <canvas ref={canvasRef} style={{ width: '100%', height: '100%' }} />
            {hoveredNode && (
                <div
                    style={{
                        position: 'absolute',
                        left: tooltipPosition.x + 5,
                        top: tooltipPosition.y + 5,
                        padding: '5px 10px',
                        backgroundColor: 'rgba(0, 0, 0, 0.7)',
                        color: 'white',
                        borderRadius: '5px',
                        pointerEvents: 'none',
                        fontSize: '12px',
                        whiteSpace: 'nowrap',
                    }}
                >
                    {hoveredNode.location}
                </div>
            )}
        </div>
    );
};

// PropTypes validation (for React)
CirclePacking.propTypes = {
    data: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.string.isRequired,
            value: PropTypes.number.isRequired,
            group: PropTypes.string,
        })
    ).isRequired,
};