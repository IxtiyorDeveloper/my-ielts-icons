import * as React from "react";
import { IIconProps } from "types";

function WarningSvg(props: IIconProps) {
  return (
    <svg
      width={props.width || 20}
      height={props.height || 20}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12.237 3.882c-.921-1.843-3.551-1.843-4.473 0l-4.997 10c-.83 1.662.378 3.617 2.236 3.617h9.995c1.858 0 3.067-1.955 2.236-3.617l-4.997-10zM9.167 7.5a.833.833 0 111.667 0v3.334a.833.833 0 11-1.667 0V7.499zm0 5.834a.833.833 0 111.667 0 .833.833 0 01-1.667 0z"
        fill={props.color || "#FFCF00"}
      />
    </svg>
  );
}

export default WarningSvg;
