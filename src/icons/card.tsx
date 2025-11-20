import * as React from "react";
import { IIconProps } from "types";

const CardSvg = (props: IIconProps) => (
  <svg
    width={props.width || 20}
    height={props.height || 16}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 16"
    {...props}
  >
    <path
      d="M17.5.5h-15A2.5 2.5 0 0 0 0 3v.833h20V3A2.5 2.5 0 0 0 17.5.5ZM0 13a2.5 2.5 0 0 0 2.5 2.5h15A2.5 2.5 0 0 0 20 13V5.5H0V13Zm4.167-4.167H7.5a.833.833 0 0 1 0 1.667H4.167a.833.833 0 1 1 0-1.667Z"
      fill={props.color || "#6084FF"}
    />
  </svg>
);

export default CardSvg;
