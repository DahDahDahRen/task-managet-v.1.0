import Card from "./Card";
import CardHeader from "./CardHeader";
import CardBody from "./CardBody";
import { IconCheckList, IconClipBoard, IconCheckCircle } from "../icon/Icon";

export default function MainMetric() {
  const metricData = [
    {
      id: 1,
      title: "Open Tasks",
      sub_title: "2 High Priority",
      count: 5,
      icon: <IconCheckList />,
    },
    {
      id: 2,
      title: "In Progress",
      sub_title: "Active right now",
      count: 2,
      icon: <IconClipBoard />,
    },
    {
      id: 3,
      title: "Completed",
      sub_title: "All-time finished",
      count: 14,
      icon: <IconCheckCircle />,
    },
  ];

  return (
    <div className="card-list-container">
      {metricData.map((data) => (
        <Card key={data.id}>
          <CardHeader>
            <p className="card-title">{data.title}</p>

            {data.icon}
          </CardHeader>
          <CardBody>
            <p className="card-count">{data.count}</p>
            <p className="card-sub-title">{data.sub_title}</p>
          </CardBody>
        </Card>
      ))}
    </div>
  );
}
