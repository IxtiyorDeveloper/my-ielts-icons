import * as React from "react";
import { IIconProps } from "types";
import { bgColors } from "../styles/theme";

const SvgComponent = (props: IIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 6}
    height={props.height || 13}
    viewBox="0 0 6 13"
    fill="none"
    {...props}
  >
    <path
      fill={props.color || bgColors.yourShadow}
      d="M1.336.994a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm3.333 0a1 1 0 1 0 .001 2 1 1 0 0 0 0-2ZM1.336 4.327a1 1 0 1 0 0 2.001 1 1 0 0 0 0-2Zm3.333 0a1 1 0 1 0 .001 2.001 1 1 0 0 0 0-2ZM1.336 7.661a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm3.333 0a1 1 0 1 0 .001 2 1 1 0 0 0 0-2Zm-3.333 3.333a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm3.333 0a1 1 0 1 0 .001 2 1 1 0 0 0 0-2Z"
    />
  </svg>
);
export default SvgComponent;
