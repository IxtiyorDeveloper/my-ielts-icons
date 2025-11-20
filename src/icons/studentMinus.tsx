import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const StudentMinusSvg: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 80}
    height={props.height || 80}
    fill="none"
    viewBox="0 0 80 80"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M60.001 66.667v-3.334C60.001 55.97 54.031 50 46.668 50H20.001c-7.364 0-13.333 5.97-13.333 13.333v3.334"
      stroke={props.color || "#fff"}
      strokeWidth={5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle
      cx={33.333}
      cy={23.333}
      r={13.333}
      stroke={props.color || "#fff"}
      strokeWidth={5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M70 36.667H60"
      stroke={props.color || "#fff"}
      strokeWidth={5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default StudentMinusSvg;
