import React, { useState, useEffect } from 'react'
import { Chart } from 'primereact/chart'
import { useSelector } from 'react-redux'

const TasksDoughnutChart = ({ groupBy }) => { 
    const tasks = useSelector(state => state.tasks.entities)
    const [chartData, setChartData] = useState({})
    const [chartOptions, setChartOptions] = useState({})

    const baseColors = ['#3b82f6', '#facc15', '#22c55e', '#ef4444', '#a855f7', '#f97316']

    useEffect(() => {
        const counts = Object.values(tasks).reduce((acc, task) => {
            const key = task[groupBy] || 'Unknown'
            acc[key] = (acc[key] || 0) + 1
            return acc
        }, {})

        const labels = Object.keys(counts)

        const colors = labels.map((_, idx) => baseColors[idx % baseColors.length])
        const hoverColors = labels.map((_, idx) => baseColors[idx % baseColors.length])

        const data = {
            labels: labels,
            datasets: [
                {
                    data: Object.values(counts),
                    backgroundColor: colors,
                    hoverBackgroundColor: hoverColors
                }
            ]
        }

        const options = { cutout: '60%' }

        setChartData(data)
        setChartOptions(options)
    }, [tasks, groupBy])

    return (
        <div className="flex-1 min-w-0">
            <h4>tasks {groupBy}</h4>
            <Chart
                type="doughnut"
                data={chartData}
                options={chartOptions}
                className="w-0 md:w-25rem"
            />
        </div>
    )
}

export default TasksDoughnutChart