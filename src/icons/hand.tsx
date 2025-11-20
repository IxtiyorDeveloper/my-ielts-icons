import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";
import { bgColors } from "../styles/theme";

const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 16}
    height={props.height || 16}
    fill="none"
    {...props}
  >
    <path
      stroke={bgColors.brilliance}
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M6.664 7.995V2.328a1 1 0 0 1 1-1v0a1 1 0 0 1 1 1v5.667M6.664 3.672a1 1 0 0 0-1-1v0a1 1 0 0 0-1 1v4.333"
    />
    <path
      stroke={bgColors.brilliance}
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8.664 3.672a1 1 0 0 1 1-1v0a1 1 0 0 1 1 1v5.667l1.267-1.268a1.036 1.036 0 0 1 1.466 0v0c.35.35.403.897.13 1.308l-2.342 3.511a4 4 0 0 1-3.328 1.782H6.664a4 4 0 0 1-4-4V5.005a1 1 0 0 1 1-1v0a1 1 0 0 1 1 1"
    />
  </svg>
);
export default SvgComponent;
