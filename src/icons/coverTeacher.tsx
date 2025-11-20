import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const CoverTeacherSvg: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 22}
    height={props.height || 22}
    fill="none"
    viewBox="0 0 22 22"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <rect
      x={11.832}
      y={13.501}
      width={4.168}
      height={2.501}
      rx={1}
      stroke={props.color || "#323232"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      clipRule="evenodd"
      d="M8.5 18.503H3.08a.417.417 0 0 1-.416-.417v-.338a1.75 1.75 0 0 1 1.746-1.746h2.76a1.75 1.75 0 0 1 1.747 1.746v.338c0 .23-.187.417-.417.417ZM5.79 13.918a1.668 1.668 0 1 1 .007 0H5.79Z"
      stroke={props.color || "#323232"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M4.332 8.5V5.163c0-.92.747-1.667 1.667-1.667h11.672c.92 0 1.667.747 1.667 1.667v9.17c0 .922-.746 1.668-1.667 1.668H11"
      stroke={props.color || "#323232"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default CoverTeacherSvg;
