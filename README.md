# 📈 Multi-Line Chart Component for React with D3.js and TypeScript

This component renders a customizable multi-line chart using **React**, **TypeScript**, and **D3.js**. It is designed for use in React applications (e.g., created with Vite) and includes support for legends and line breaks where data values are `null`.

---

## ✅ Prerequisites

Ensure your project is set up with **React** and **TypeScript**. Then install the required libraries:

```bash
npm install d3
npm install --save-dev @types/d3
```

---

## 🧩 Component Overview

`MultiLineChart` is a functional React component that displays multiple lines on a single SVG-based chart. It is:

- **Customizable** (size, margins)
- **Typed** using TypeScript interfaces
- **Legend-enabled** (displays line titles)
- **Gap-aware** (handles `null` values by breaking the line)

---

## 🧾 Props

| Prop Name | Type | Default | Description |
|-----------|------|---------|-------------|
| `data` | `SampleData[]` | **Required** | Array of line data objects. Each represents a line in the chart. |
| `width` | `number` | `600` | Width of the SVG container. |
| `height` | `number` | `400` | Height of the SVG container. |
| `margin` | `{ top: number; right: number; bottom: number; left: number; }` | `{ top: 20, right: 30, bottom: 40, left: 50 }` | Margin around the chart area. |

---

## 🧱 Data Structure

The `data` prop should follow this structure:

```ts
export interface SampleData {
  title: string;
  data: Array<[number, number | null]>;
}
```

- `title`: Name of the data line (used in the legend).
- `data`: Array of tuples. Each tuple includes:
  - `x`: number (e.g., time or sequence)
  - `y`: number or `null` (use `null` for gaps)

### Example Data (`sample_data.json`)
```json
[
  {
    "title": "Line A",
    "data": [
      [1, 25],
      [2, 30],
      [3, 45],
      [4, null],
      [5, 60]
    ]
  },
  {
    "title": "Line B",
    "data": [
      [1, 35],
      [2, 40],
      [3, 30],
      [4, 50],
      [5, 45]
    ]
  }
]
```

---

## 🚀 Usage

### 1. Create the Component

Save your component code as `MultiLineChart.tsx`.

### 2. Import Sample Data

If you're using JSON data:

```ts
import sampleData from './sample_data.json'; // Adjust the path as needed
```

### 3. Use the Component

In your parent file (e.g., `App.tsx`):

```tsx
import React from 'react';
import MultiLineChart from './MultiLineChart'; // Adjust path if needed
import sampleData from './sample_data.json';   // Adjust path if needed

const App = () => {
  return (
    <div className="App">
      <h1>Multi-Line Chart Example</h1>
      <MultiLineChart data={sampleData} />
    </div>
  );
};

export default App;
```

---

## 📊 Output

This setup renders:

- A multi-line chart using your provided data
- A legend identifying each line by its title
- Proper gaps in lines where `null` values appear

---

## 🛠 Customization Tips

- Adjust `width`, `height`, and `margin` props for responsive design
- Use CSS to style the chart container or titles
- Extend the component to support tooltips, zooming, or transitions

---

## 📎 License

This component is free to use and modify in personal or commercial projects. Attribution appreciated but not required.
