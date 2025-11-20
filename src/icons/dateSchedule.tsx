import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const DateScheduleSvg: FC<IIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 20}
    height={props.height || 20}
    viewBox="0 0 20 20"
    fill="none"
    {...props}
  >
    <path
      fill={props.color || "#141416"}
      d="M13.304 1.68c.46 0 .833.373.833.833a3.333 3.333 0 0 1 3.333 3.333l.026.885L2.47 6.68v-.834a3.333 3.333 0 0 1 3.334-3.333.833.833 0 1 1 1.666 0h5c0-.46.373-.833.834-.833Zm4.192 6.666v5.834a3.333 3.333 0 0 1-3.333 3.333H5.829a3.333 3.333 0 0 1-3.333-3.333V8.346h15ZM8.33 10.013a.834.834 0 1 0 .001 1.667.834.834 0 0 0 0-1.667Zm-2.5 0a.834.834 0 1 0 .001 1.667.834.834 0 0 0 0-1.667Zm8.334 2.5a.834.834 0 1 0 0 1.668.834.834 0 0 0 0-1.668Zm-2.5 0a.834.834 0 1 0 0 1.668.834.834 0 0 0 0-1.668Z"
    />
  </svg>
);

export default DateScheduleSvg;
