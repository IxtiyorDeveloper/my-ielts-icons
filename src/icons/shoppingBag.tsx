import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 14}
    height={props.height || 14}
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M1.76 6.595A1.75 1.75 0 0 1 3.5 4.668h1.167v1.167a.583.583 0 0 0 1.166 0V4.668h2.334v1.167a.583.583 0 0 0 1.166 0V4.668H10.5a1.75 1.75 0 0 1 1.741 1.927l-.414 4.083a1.75 1.75 0 0 1-1.742 1.573h-6.17a1.75 1.75 0 0 1-1.741-1.573l-.415-4.083ZM4.668 4.083a2.333 2.333 0 0 1 4.667 0v.584H8.168v-.584a1.167 1.167 0 0 0-2.333 0v.584H4.668v-.584Z"
      fill="#8373FE"
    />
  </svg>
);

export default SvgComponent;
