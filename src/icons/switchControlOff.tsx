import * as React from "react";
import { IIconProps } from "types";

const SwitchControlOffSvg = (props: IIconProps) => (
  <svg
    width={props.width || 24}
    height={props.height || 24}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M.25 11C.25 5.063 5.063.25 11 .25S21.75 5.063 21.75 11 16.937 21.75 11 21.75.25 16.937.25 11Zm13.937-3.187a.75.75 0 0 1 0 1.06L8.53 14.53a.75.75 0 0 1-1.06-1.06l5.657-5.657a.75.75 0 0 1 1.06 0ZM8 9a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm6 6a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"
      // fill={props.isActive ? "#23C16B" : "#979C9E"}
      fill={props.color || "#979C9E"}
    />
  </svg>
);

export default SwitchControlOffSvg;
