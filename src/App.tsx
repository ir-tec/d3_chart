
import './App.css'
import MultiLineChart, { type SampleData } from './components/d3_chart'
import data from "./core/sample_data.json"
function App() {
 
  return (
    <div className=''>
        <MultiLineChart data={data as SampleData[]}/>
    </div>
  )
}

export default App
