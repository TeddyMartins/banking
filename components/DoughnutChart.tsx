"use client"

import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);



const DoughnutChart = ({accounts}: DoughnutChartProps) => {

    const data = {
        datasets: [
            {
                label: 'Banks',
                data: [1250, 2500, 3750],
                // these are the colors for each banks
                backgroundColor: ['#0747b6', '#2265d8', '#2f91fa']
            }
        ],
        labels: ['Bank 1', 'Bank 2', 'Bank 3']
    }


  return (
    <Doughnut 
    data={data}
    options={{
        // cutout to modify the inner radius of the circlce. How wide the hole is which is also how thick it is
        cutout: '60%',
        plugins: {
            legend: {
                display: false
            }
        }
    }}
    />
  )
}

export default DoughnutChart