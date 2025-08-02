import React, { useRef, useEffect } from 'react';
import * as d3 from 'd3';

export interface SampleData {
  title: string;
  data: Array<[number, number | null]>;
}

type Props = {
  data: SampleData[];
  width?: number;
  height?: number;
  margin?: { top: number; right: number; bottom: number; left: number };
};

const MultiLineChart: React.FC<Props> = ({
  data,
  width = 800,
  height = 400,
  margin = { top: 20, right: 30, bottom: 40, left: 50 },
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!data || data.length === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const allXValues = data.flatMap(d => d.data.map(([x]) => x));
    const allYValues = data.flatMap(d =>
      d.data.map(([, y]) => y).filter((y): y is number => y !== null)
    );

    const xScale = d3
      .scaleLinear()
      .domain(d3.extent(allXValues) as [number, number])
      .range([0, innerWidth]);

    const yScale = d3
      .scaleLinear()
      .domain([d3.min(allYValues) ?? 0, d3.max(allYValues) ?? 100])
      .nice()
      .range([innerHeight, 0]);

    const lineGenerator = d3
      .line<[number, number | null]>()
      .defined(([, y]) => y !== null)
      .x(([x]) => xScale(x))
      .y(([, y]) => yScale(y as number));

    const chart = svg
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // Axes
    chart
      .append('g')
      .attr('transform', `translate(0,${innerHeight})`)
      .call(d3.axisBottom(xScale));

    chart.append('g').call(d3.axisLeft(yScale));

    const color = d3.scaleOrdinal(d3.schemeCategory10);

    data.forEach((line, index) => {
      chart
        .append('path')
        .datum(line.data)
        .attr('fill', 'none')
        .attr('stroke', color(index.toString())!)
        .attr('stroke-width', 1)
        .attr('d', lineGenerator);
    });

    // Legend
    const legend = svg
      .append('g')
      .attr('transform', `translate(${width - margin.right}, ${margin.top})`);

    const legendItemHeight = 30;

    data.forEach((line, index) => {
      const legendItem = legend
        .append('g')
        .attr('transform', `translate(0, ${index * legendItemHeight})`);

      legendItem
        .append('rect')
        .attr('width', 10)
        .attr('height', 10)
        .attr('fill', color(index.toString())!);

      legendItem
        .append('text')
        .attr('x', -180)
        .attr('y', 8)
        .text(line.title)
        .attr('fill', 'currentColor')
        .attr('alignment-baseline', 'middle');
    });
  }, [data, width, height, margin]);

  return <svg ref={svgRef} width={width} height={height} />;
};

export default MultiLineChart;