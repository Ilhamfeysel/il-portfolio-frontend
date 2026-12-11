
import { useState } from "react";

import type {
  ResearchChartData,
  ResearchSource,
} from "../../types/research";

import "./ResearchChart.css";

interface ResearchChartProps {
  chart: ResearchChartData;
  sources: ResearchSource[];
}

function formatValue(value: number, unit: "%" | "number") {
  return `${value.toLocaleString("en-US", {
    maximumFractionDigits: 2,
  })}${unit === "%" ? "%" : ""}`;
}

export default function ResearchChart({
  chart,
  sources,
}: ResearchChartProps) {
  const [hiddenSeries, setHiddenSeries] = useState<string[]>([]);
  const [showData, setShowData] = useState(false);

  const activeSeries = chart.series.filter(
    (series) => !hiddenSeries.includes(series.key)
  );

  const allValues = chart.data.flatMap((point) =>
    chart.series.map(
      (series) => point.values[series.key] ?? 0
    )
  );

  const rawMin = Math.min(0, ...allValues);
  const rawMax = Math.max(0, ...allValues);

  const minValue = rawMin;

  const maxValue =
    chart.scale === "percentage"
      ? Math.max(100, rawMax)
      : rawMax;

      const range = maxValue - minValue || 1;

  const width = Math.max(640, chart.data.length * 52);
  const height = 320;

  const padding = {
    top: 30,
    right: 30,
    bottom: 45,
    left: 65,
  };

  const plotWidth = width - padding.left - padding.right;

  const plotHeight =
    height - padding.top - padding.bottom;

  const numericLabels = chart.data.map(
    (point) => Number(point.label)
  );

  const usesNumericAxis =
    chart.type === "line" &&
    chart.data.length > 1 &&
    chart.data.every(
      (point) =>
        point.label.trim() !== "" &&
        Number.isFinite(Number(point.label))
    ) &&
    numericLabels[numericLabels.length - 1] >
      numericLabels[0];

  const getX = (index: number) => {
    if (chart.data.length === 1) {
      return padding.left + plotWidth / 2;
    }

    if (usesNumericAxis) {
      const first = numericLabels[0];
      const last = numericLabels[numericLabels.length - 1];

      return (
        padding.left +
        ((numericLabels[index] - first) / (last - first)) *
          plotWidth
      );
    }

    return (
      padding.left +
      (index / (chart.data.length - 1)) * plotWidth
    );
  };

  const getY = (value: number) =>
    padding.top +
    ((maxValue - value) / range) * plotHeight;

  const zeroY = getY(0);

  const ticks = Array.from(
    { length: 5 },
    (_, index) => minValue + (range / 4) * index
  );

  const toggleSeries = (key: string) => {
    setHiddenSeries((previous) => {
      if (previous.includes(key)) {
        return previous.filter((item) => item !== key);
      }

      if (previous.length === chart.series.length - 1) {
        return previous;
      }

      return [...previous, key];
    });
  };

  const renderGrid = () => (
    <g className="research-chart-grid">
      {ticks.map((tick, index) => {
        const y = getY(tick);

        return (
          <g key={index}>
            <line
              x1={padding.left}
              x2={width - padding.right}
              y1={y}
              y2={y}
              stroke="#e8dfe3"
              strokeDasharray="4 4"
            />

            <text
              x={padding.left - 12}
              y={y + 4}
              textAnchor="end"
              className="research-chart-axis-label"
            >
              {formatValue(tick, chart.unit)}
            </text>
          </g>
        );
      })}

      <line
        x1={padding.left}
        x2={width - padding.right}
        y1={zeroY}
        y2={zeroY}
        stroke="#b8a5ae"
      />
    </g>
  );

  const renderLineChart = () => (
    <div className="research-chart-scroll">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="research-chart-svg"
        role="img"
        aria-label={chart.title}
      >
        {renderGrid()}

        {chart.data.map((point, index) => (
          <text
            key={point.label}
            x={getX(index)}
            y={height - 15}
            textAnchor="middle"
            className="research-chart-axis-label"
          >
            {point.label}
          </text>
        ))}

        {activeSeries.map((series) => {
          const points = chart.data
            .map((point, index) => {
              const value = point.values[series.key] ?? 0;

              return `${getX(index)},${getY(value)}`;
            })
            .join(" ");

          return (
            <g key={series.key}>
              <polyline
                points={points}
                fill="none"
                stroke={series.color}
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {chart.data.map((point, index) => {
                const value = point.values[series.key] ?? 0;

                return (
                  <circle
                    key={point.label}
                    cx={getX(index)}
                    cy={getY(value)}
                    r={4}
                    fill={series.color}
                    stroke="#ffffff"
                    strokeWidth={1.5}
                    className="research-chart-point"
                  >
                    <title>
                      {`${point.label}: ${series.label} ${formatValue(
                        value,
                        chart.unit
                      )}`}
                    </title>
                  </circle>
                );
              })}
            </g>
          );
        })}
      </svg>
    </div>
  );

  const renderBarChart = () => {
    const groupWidth =
      plotWidth / Math.max(chart.data.length, 1);

    const barWidth = Math.min(
      75,
      (groupWidth * 0.7) / activeSeries.length
    );

    return (
      <div className="research-chart-scroll">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="research-chart-svg"
          role="img"
          aria-label={chart.title}
        >
          {renderGrid()}

          {chart.data.map((point, index) => {
            const centerX =
              padding.left +
              groupWidth * index +
              groupWidth / 2;

            return (
              <g key={point.label}>
                {activeSeries.map((series, seriesIndex) => {
                  const value =
                    point.values[series.key] ?? 0;

                  const x =
                    centerX -
                    (barWidth * activeSeries.length) / 2 +
                    seriesIndex * barWidth;

                  const y = Math.min(getY(value), zeroY);

                  const barHeight = Math.abs(
                    getY(value) - zeroY
                  );

                  return (
                    <g key={series.key}>
                      <rect
                        x={x + 2}
                        y={y}
                        width={Math.max(barWidth - 4, 1)}
                        height={barHeight}
                        rx={4}
                        fill={series.color}
                      >
                        <title>
                          {`${point.label}: ${formatValue(
                            value,
                            chart.unit
                          )}`}
                        </title>
                      </rect>

                      <text
                        x={x + barWidth / 2}
                        y={
                          value >= 0
                            ? y - 10
                            : y + barHeight + 15
                        }
                        textAnchor="middle"
                        className="research-chart-value"
                      >
                        {formatValue(value, chart.unit)}
                      </text>
                    </g>
                  );
                })}

                <text
                  x={centerX}
                  y={height - 15}
                  textAnchor="middle"
                  className="research-chart-axis-label"
                >
                  {point.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  };

  const renderHorizontalChart = () => {
    const zeroPosition = ((0 - minValue) / range) * 100;

    return (
      <div className="research-horizontal-chart">
        {chart.data.map((point) => (
          <div
            className="research-horizontal-row"
            key={point.label}
          >
            <span className="research-horizontal-label">
              {point.label}
            </span>

            {activeSeries.map((series) => {
              const value = point.values[series.key] ?? 0;

              const barWidth =
                (Math.abs(value) / range) * 100;

              const left =
                value < 0
                  ? zeroPosition - barWidth
                  : zeroPosition;

              return (
                <div
                  className="research-horizontal-series"
                  key={series.key}
                >
                  <div className="research-horizontal-details">
                    {activeSeries.length > 1 && (
                      <span>{series.label}</span>
                    )}

                    <strong>
                      {formatValue(value, chart.unit)}
                    </strong>
                  </div>

                  <div
                    className="research-horizontal-track"
                    role="img"
                    aria-label={`${point.label}: ${series.label} ${formatValue(
                      value,
                      chart.unit
                    )}`}
                  >
                    {minValue < 0 && (
                      <span
                        className="research-horizontal-zero"
                        style={{
                          left: `${zeroPosition}%`,
                        }}
                      />
                    )}

                    <span
                      className="research-horizontal-bar"
                      style={{
                        left: `${left}%`,
                        width: `${barWidth}%`,
                        backgroundColor: series.color,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        ))}

        <div className="research-horizontal-axis">
          <span>{formatValue(minValue, chart.unit)}</span>
          <span>{formatValue(maxValue, chart.unit)}</span>
        </div>
      </div>
    );
  };

  return (
    <figure className="research-chart">
      <div className="research-chart-header">
        <h3>{chart.title}</h3>

        {chart.subtitle && <p>{chart.subtitle}</p>}
      </div>

      {chart.series.length > 1 && (
        <div
          className="research-chart-legend"
          aria-label="Chart series"
        >
          {chart.series.map((series) => {
            const isHidden = hiddenSeries.includes(
              series.key
            );

            return (
              <button
                type="button"
                key={series.key}
                className={`research-chart-legend-button ${
                  isHidden ? "is-hidden" : ""
                }`}
                aria-pressed={!isHidden}
                disabled={
                  !isHidden && activeSeries.length === 1
                }
                onClick={() => toggleSeries(series.key)}
              >
                <span
                  className="research-chart-legend-dot"
                  style={{
                    backgroundColor: series.color,
                  }}
                />

                {series.label}
              </button>
            );
          })}
        </div>
      )}

      {chart.type === "line" && renderLineChart()}

      {chart.type === "bar" && renderBarChart()}

      {chart.type === "horizontal-bar" &&
        renderHorizontalChart()}

      <button
        type="button"
        className="research-chart-data-button"
        aria-expanded={showData}
        onClick={() => setShowData((previous) => !previous)}
      >
        {showData ? "Hide data" : "View data"}
      </button>

      {showData && (
        <div className="research-chart-table-wrapper">
          <table className="research-chart-table">
            <caption>{chart.title}</caption>

            <thead>
              <tr>
                <th scope="col">Category</th>

                {chart.series.map((series) => (
                  <th scope="col" key={series.key}>
                    {series.label}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {chart.data.map((point) => (
                <tr key={point.label}>
                  <th scope="row">{point.label}</th>

                  {chart.series.map((series) => (
                    <td key={series.key}>
                      {formatValue(
                        point.values[series.key] ?? 0,
                        chart.unit
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <figcaption className="research-chart-caption">
        {chart.note && <p>{chart.note}</p>}

        <div className="research-chart-sources">
          <span>Sources:</span>

          {chart.sourceIds.map((sourceId) => {
            const sourceIndex = sources.findIndex(
              (source) => source.id === sourceId
            );

            if (sourceIndex === -1) return null;

            const source = sources[sourceIndex];

            return (
              <a
                key={sourceId}
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                title={source.title}
              >
                [{sourceIndex + 1}]
              </a>
            );
          })}
        </div>
      </figcaption>
    </figure>
  );
}
