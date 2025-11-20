import * as React from "react";
import { IIconProps } from "types";

const SvgComponent = (props: IIconProps) => (
  <svg
    width={18}
    height={16}
    viewBox="0 0 18 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M16.501 6.747h-.833v-.833a.833.833 0 1 0-1.667 0v.833h-.833a.833.833 0 0 0 0 1.667h.833v.833a.833.833 0 1 0 1.667 0v-.833h.833a.833.833 0 0 0 0-1.667Zm-6.416 1.434a4.1 4.1 0 0 0 1.416-3.1 4.167 4.167 0 0 0-8.333 0 4.1 4.1 0 0 0 1.417 3.1 6.666 6.666 0 0 0-3.917 6.066.833.833 0 0 0 1.667 0 5 5 0 1 1 10 0 .833.833 0 0 0 1.666 0 6.666 6.666 0 0 0-3.916-6.066Zm-2.75-.6a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z"
      fill={props?.color ?? "#000"}
    />
  </svg>
);

export default SvgComponent;
