import * as React from "react";
import { IIconProps } from "types";

const PaintSvg = (props: IIconProps) => (
  <svg
    width={18}
    height={18}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 22 22"
    {...props}
  >
    <path
        d="M11 5.847a.25.25 0 0 0-.25.252.252.252 0 1 0 .25-.252M6.347 10.996a.252.252 0 1 0-.503.003.252.252 0 0 0 .503-.003M14.646 7.35a.252.252 0 1 0-.353.357.252.252 0 0 0 .353-.357M7.71 14.288a.252.252 0 1 0-.353.357.252.252 0 0 0 .353-.357M7.71 7.706a.252.252 0 1 0-.357-.353.252.252 0 0 0 .357.353"
        stroke={props.color || "#353945"}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
    />
    <path
        clipRule="evenodd"
        d="M11 19.25a8.25 8.25 0 0 1-8.247-8.484c.12-4.305 3.708-7.894 8.013-8.013A8.25 8.25 0 0 1 19.25 11v.916c0 1.013-.82 1.834-1.834 1.834h-1.89a1.833 1.833 0 0 0-1.764 2.336l.236.826a1.833 1.833 0 0 1-1.762 2.338H11Z"
        stroke={props.color || "#353945"}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
    />
  </svg>
);

export default PaintSvg;
