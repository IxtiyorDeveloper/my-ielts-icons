import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const SvgComponent: FC<IIconProps> = (props) => (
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
      d="M1.94 4.697c-.272.535-.272 1.235-.272 2.635v5.333c0 1.4 0 2.1.272 2.635a2.5 2.5 0 0 0 1.093 1.093c.535.272 1.235.272 2.635.272h8.667c1.4 0 2.1 0 2.635-.272a2.5 2.5 0 0 0 1.092-1.093c.273-.534.273-1.235.273-2.635V7.332c0-1.4 0-2.1-.273-2.635a2.5 2.5 0 0 0-1.092-1.092c-.535-.273-1.235-.273-2.635-.273H5.668c-1.4 0-2.1 0-2.635.273A2.5 2.5 0 0 0 1.94 4.697Zm4.366 2.115a.833.833 0 1 0-.943 1.374l3.224 2.211a2.5 2.5 0 0 0 2.829 0l3.223-2.211a.833.833 0 0 0-.942-1.374l-3.224 2.211a.833.833 0 0 1-.943 0L6.306 6.812Z"
      fill="#141416"
    />
  </svg>
);

export default SvgComponent;
