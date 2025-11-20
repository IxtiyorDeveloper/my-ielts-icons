import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const DoubleCheckSvg: FC<IIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 12}
    height={props.height || 8}
    fill="none"
    viewBox="0 0 12 8"
    {...props}
  >
    <path
      fill={props.color || "#fff"}
      stroke={props.color || "#fff"}
      strokeWidth={0.2}
      d="M5.584 5.512a.369.369 0 0 0 .28-.127l3.185-3.65a.37.37 0 1 0-.557-.488L5.306 4.898a.37.37 0 0 0 .279.614Z"
    />
    <path
      fill={props.color || "#fff"}
      stroke={props.color || "#fff"}
      strokeWidth={0.2}
      d="M11.474.891a.37.37 0 0 0-.523.036L5.743 6.896 3.226 4.1a.37.37 0 1 0-.55.495l1.469 1.631-.583.668-2.516-2.794a.37.37 0 1 0-.55.496l2.796 3.104c.07.078.17.122.275.122h.003a.37.37 0 0 0 .276-.126l.798-.916.829.92c.07.078.17.123.275.123h.002a.37.37 0 0 0 .276-.127l5.483-6.283a.37.37 0 0 0-.035-.523Z"
    />
  </svg>
);

export default DoubleCheckSvg;
