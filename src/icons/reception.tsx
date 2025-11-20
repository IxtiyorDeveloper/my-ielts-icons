import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const ReceptionSvg: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 80}
    height={props.height || 80}
    fill="none"
    viewBox="0 0 80 80"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <circle
      cx={40.001}
      cy={15.001}
      r={8.333}
      stroke={props.color || "#FDEED1"}
      strokeWidth={5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M39.999 43.335V31.668M70 43.332v26.667H10V43.332M73.335 43.335H6.668"
      stroke={props.color || "#FDEED1"}
      strokeWidth={5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M56.665 43.335v-2.143a9.524 9.524 0 0 0-9.523-9.524H32.856a9.524 9.524 0 0 0-9.524 9.524v2.143"
      stroke={props.color || "#FDEED1"}
      strokeWidth={5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default ReceptionSvg;
