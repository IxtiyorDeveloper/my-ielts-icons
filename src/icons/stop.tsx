import * as React from "react";
import { IIconProps } from "types";
import { bgColors } from "../styles/theme";
const SvgComponent = (props: IIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props?.width || 20}
    height={props?.height || 20}
    viewBox="0 0 16 16"
    fill="none"
    {...props}
  >
    <path
      fill={props?.color || bgColors.white}
      fillRule="evenodd"
      d="M15.236 7.995a7.237 7.237 0 1 1-14.473 0 7.237 7.237 0 0 1 14.473 0Zm-3.686 4.573a5.79 5.79 0 0 1-8.124-8.124l8.124 8.124Zm1.023-1.023L4.45 3.42a5.79 5.79 0 0 1 8.124 8.124Z"
      clipRule="evenodd"
    />
  </svg>
);
export default SvgComponent;
