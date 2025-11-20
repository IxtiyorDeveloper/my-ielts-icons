import * as React from "react";
import { IIconProps } from "types";

const MainSvg = (props: IIconProps) => (
  <svg
    width={props.width || 18}
    height={props.height || 14}
    fill="none"
    viewBox='0 0 18 14'
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M.94 1.697C.668 2.232.668 2.932.668 4.332v5.333c0 1.4 0 2.1.272 2.635a2.5 2.5 0 0 0 1.093 1.093c.535.272 1.235.272 2.635.272h8.667c1.4 0 2.1 0 2.635-.272a2.5 2.5 0 0 0 1.092-1.093c.273-.534.273-1.235.273-2.635V4.332c0-1.4 0-2.1-.273-2.635A2.5 2.5 0 0 0 15.97.605c-.535-.273-1.235-.273-2.635-.273H4.668c-1.4 0-2.1 0-2.635.273A2.5 2.5 0 0 0 .94 1.697Zm4.366 2.115a.833.833 0 1 0-.943 1.374l3.224 2.211a2.5 2.5 0 0 0 2.829 0l3.223-2.211a.833.833 0 0 0-.942-1.374L9.473 6.023a.833.833 0 0 1-.943 0L5.306 3.812Z"
      fill={props.color || "#141416"}
    />
  </svg>
);

export default MainSvg;
