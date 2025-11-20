import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";
const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 22}
    height={props.height || 22}
    fill="none"
    {...props}
    viewBox="0 0 22 22"
  >
    <path
      stroke={props.color ?? "#323232"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M11.918 14.67v2.75c0 1.012.82 1.833 1.833 1.833h4.584c1.012 0 1.833-.821 1.833-1.834v-2.75c0-1.012-.82-1.833-1.833-1.833H13.75c-1.012 0-1.833.82-1.833 1.833Z"
      clipRule="evenodd"
    />
    <path
      stroke={props.color ?? "#323232"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M20.168 15.583h-8.25M8.25 16.5H6.417a3.667 3.667 0 0 1-3.667-3.667V6.417A3.667 3.667 0 0 1 6.417 2.75h9.166a3.667 3.667 0 0 1 3.667 3.667v2.75"
    />
    <path
      stroke={props.color ?? "#323232"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="m15.585 6.892-3.881 1.672a1.761 1.761 0 0 1-1.403-.002L6.418 6.875"
    />
  </svg>
);
export default SvgComponent;
