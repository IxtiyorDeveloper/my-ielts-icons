import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const StudentCheckedSvg: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 80}
    height={props.height || 80}
    fill="none"
    viewBox="0 0 80 80"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <circle
      cx={55.831}
      cy={59.167}
      r={14.167}
      stroke={props.color || "#fff"}
      strokeWidth={5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="m60.597 56.36-5.95 5.946-3.577-3.567M33.333 50h-10C15.97 50 10 55.97 10 63.333v3.334"
      stroke={props.color || "#fff"}
      strokeWidth={5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle
      cx={36.669}
      cy={23.333}
      r={13.333}
      stroke={props.color || "#fff"}
      strokeWidth={5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default StudentCheckedSvg;
