import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const MIN_WIDTH_PER_POST = 80;

const truncate = (text) => (text.length > 10 ? `${text.slice(0, 9)}…` : text);

function PostsChart({ posts }) {
  const data = posts.map((post) => ({
    id: post._id,
    title: post.title,
    views: post.views,
    visitors: new Set(post.visitors).size,
  }));

  return (
    <div className="overflow-x-auto">
      <div
        className="h-80 text-xs"
        style={{ minWidth: data.length * MIN_WIDTH_PER_POST }}
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barCategoryGap="25%" margin={{ top: 10 }}>
            <CartesianGrid vertical={false} stroke="#e5e7eb" />
            <XAxis
              dataKey="id"
              interval={0}
              tickLine={false}
              axisLine={{ stroke: "#d1d5db" }}
              tick={{ fill: "#6b7280" }}
              tickFormatter={(_, index) => truncate(data[index].title)}
            />
            <YAxis
              width={40}
              allowDecimals={false}
              tickLine={false}
              axisLine={false}
              tick={{ fill: "#6b7280" }}
            />
            <Tooltip
              cursor={{ fill: "#f3f4f6" }}
              labelFormatter={(id) =>
                data.find((post) => post.id === id)?.title
              }
            />
            <Legend iconType="circle" wrapperStyle={{ fontSize: 14 }} />
            <Bar
              dataKey="views"
              name="Views"
              fill="#2a78d6"
              maxBarSize={40}
              radius={[4, 4, 0, 0]}
            />
            <Bar
              dataKey="visitors"
              name="Visitors"
              fill="#eb6834"
              maxBarSize={40}
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default PostsChart;
