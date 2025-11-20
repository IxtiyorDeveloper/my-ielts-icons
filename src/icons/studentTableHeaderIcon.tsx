import * as React from "react";
import { IIconProps } from "types";

const StudentTableHeaderIconSvg = (props: IIconProps) => (
  <svg
    width={20}
    height={20}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M10 14.233V17.5M2.5 17.5v-1.226a2.5 2.5 0 0 1 2.01-2.452l2.371-.474c.196-.04.4.001.566.112v0a4.602 4.602 0 0 0 5.106 0v0a.754.754 0 0 1 .566-.112l2.371.474a2.5 2.5 0 0 1 2.01 2.452V17.5M13.333 6.165v2.168A3.333 3.333 0 0 1 10 11.667v0a3.333 3.333 0 0 1-3.333-3.334V6.165M11.751 11.171l.604 2.414M8.251 11.171l-.603 2.414"
      stroke="#777E91"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      clipRule="evenodd"
      d="m5.08 5.38 3.713 1.838c.76.376 1.654.376 2.414 0L14.92 5.38a.887.887 0 0 0 0-1.593l-3.712-1.838a2.723 2.723 0 0 0-2.414 0L5.081 3.787a.887.887 0 0 0 0 1.593Z"
      stroke="#777E91"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M15.417 4.612V6.78"
      stroke="#777E91"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default StudentTableHeaderIconSvg;
