import { Progress, Tooltip } from 'antd';
import React from 'react';

const TierRenderer = (props) => {
  const grades = [
    {
      grade: "A",
      color: "bg-emerald-50",
      borderColor: "border-emerald-400",
      textColor: "text-emerald-600",
      range: "90-100%",
    },
    {
      grade: "B",
      color: "bg-teal-50",
      borderColor: "border-teal-400",
      textColor: "text-teal-600",
      range: "81-89%",
    },
    {
      grade: "C",
      color: "bg-sky-50",
      borderColor: "border-sky-400",
      textColor: "text-sky-600",
      range: "70-80%",
    },
    {
      grade: "D",
      color: "bg-amber-50",
      borderColor: "border-amber-400",
      textColor: "text-amber-600",
      range: "61-69%",
    },
    {
      grade: "E",
      color: "bg-orange-50",
      borderColor: "border-orange-400",
      textColor: "text-orange-600",
      range: "51-60%",
    },
    {
      grade: "F",
      color: "bg-rose-50",
      borderColor: "border-rose-400",
      textColor: "text-rose-600",
      range: "Below 50%",
    },
  ]
  const renderGrade = (grade) => {
    const gradeInfo = grades.find((x) => x.grade === grade)
    return <>
      <Tooltip title={`Ranking Score: ${gradeInfo.range}`}>
        <div className="p-4 flex items-center justify-center">
          <div
            className={`w-12 h-12 rounded-full flex items-center justify-center border-2 ${gradeInfo.color} ${gradeInfo.borderColor} transition-all duration-200 hover:shadow-md`}
          >
            <span className={`font-medium text-lg ${gradeInfo.textColor}`}>{gradeInfo.grade}</span>
          </div>
        </div>
      </Tooltip>
    </>
  }
  return (
    <div>
      {renderGrade(props.value)}
    </div>
  );
}

export default TierRenderer;
