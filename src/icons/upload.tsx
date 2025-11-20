import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 20}
    height={props.height || 20}
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M12.5 12.5 10 10M10 10l-2.5 2.5M9.999 16.667V10M6.668 15.832H5.001a3.333 3.333 0 0 1 0-6.667l-.008-.058a5.06 5.06 0 1 1 10.017 0L15 9.165a3.333 3.333 0 1 1 0 6.667h-1.666"
      stroke={props.color || "#353945"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default SvgComponent;
