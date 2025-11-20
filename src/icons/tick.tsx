import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const TickSvg: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 8}
    height={props.height || 8}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M6.5 2.281 3.062 5.72 1.5 4.156"
      stroke={props?.color ?? "#FCFCFD"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default TickSvg;
