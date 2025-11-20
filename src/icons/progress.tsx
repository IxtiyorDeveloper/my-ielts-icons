import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";
import { textColors } from "../styles/theme";

const ProgressSvg: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 20}
    height={props.height || 20}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M13.333 5a.833.833 0 1 0 0 1.667h2.155l-4.655 4.655-2.155-2.155a1.667 1.667 0 0 0-2.357 0l-4.41 4.41a.833.833 0 1 0 1.178 1.179l4.41-4.41L9.656 12.5c.65.65 1.706.65 2.357 0l4.654-4.655V10a.833.833 0 0 0 1.667 0V5.833A.833.833 0 0 0 17.5 5h-4.167Z"
      stroke={props.color || textColors.yourShadow}
    />
  </svg>
);

export default ProgressSvg;
