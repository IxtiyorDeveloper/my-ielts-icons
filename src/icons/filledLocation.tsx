import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const FilledLocation: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 20}
    height={props.height || 20}
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M9.999 1.68a6.667 6.667 0 0 0-6.667 6.666c0 2.89 1.873 6.177 4.4 8.907.083.087.15.156.235.234.716.641 1.458.868 2.032.86h.025c.599 0 1.442-.27 2.24-1.068 2.426-2.425 4.401-6.001 4.401-8.933A6.667 6.667 0 0 0 10 1.68Zm0 4.166a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Z"
      fill={props?.color ?? "#141416"}
    />
  </svg>
);

export default FilledLocation;
