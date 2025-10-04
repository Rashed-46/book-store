import React from "react";
import { useLoaderData } from "react-router";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LabelList,
  CartesianGrid,
} from "recharts";

const ReadPages = () => {
  const data = useLoaderData();

  return (
    <div className="my-8">
      <h2 className="text-2xl font-bold text-center mb-6">Read Pages Chart</h2>

      <div className="w-full h-[400px]">
        <ResponsiveContainer>
          <AreaChart
            data={data}
            margin={{ top: 20, right: 20, left: 20, bottom: 60 }} // extra bottom space for labels
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="bookName"
              interval={0} // show all names
              tick={{ fontSize: 12 }}
              angle={-30} // rotate label
              textAnchor="end" // align to end for better readability
              height={60}
            />
            <YAxis />
            <Tooltip />

            <defs>
              <linearGradient id="colorPages" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
              </linearGradient>
            </defs>

            <Area
              type="basis"
              dataKey="totalPages"
              stroke="#8884d8"
              fill="url(#colorPages)"
            >
              <LabelList dataKey="totalPages" position="top" />
            </Area>
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ReadPages;
