'use client'

import { useEffect, useState } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from 'recharts'

type PriceHistory = {
  price: number
  timestamp: string
}

export default function PriceHistoryChart({
  flightNumber
}: {
  flightNumber: string
}) {

  const [data, setData] = useState<PriceHistory[]>([])

  useEffect(() => {
    fetch(`http://localhost:8080/api/prices/history/${flightNumber}`)
      .then(res => res.json())
      .then(setData)
  }, [flightNumber])

  return (
    <div style={{ height: 250 }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis dataKey="timestamp" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="price" stroke="#2563eb" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}