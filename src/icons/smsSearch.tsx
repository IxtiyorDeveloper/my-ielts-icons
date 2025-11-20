import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const SmsSearchSvg: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 20}
    height={props.height || 20}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M15 14.167a.833.833 0 1 0 0 1.666.833.833 0 0 0 0-1.666ZM12.5 15a2.5 2.5 0 1 1 4.756 1.078l.833.833a.834.834 0 0 1-1.178 1.178l-.833-.833A2.5 2.5 0 0 1 12.5 15Z"
      fill={props.color || "#141416"}
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M1.668 7.332c0-1.4 0-2.1.272-2.635a2.5 2.5 0 0 1 1.093-1.092c.535-.273 1.235-.273 2.635-.273h8.667c1.4 0 2.1 0 2.635.273a2.5 2.5 0 0 1 1.092 1.092c.273.535.273 1.235.273 2.635v2.833c0 .234 0 .35-.046.44a.416.416 0 0 1-.182.182c-.089.045-.206.045-.439.045h-1.833a5 5 0 0 0-5 5v.167c0 .233 0 .35-.046.439a.417.417 0 0 1-.182.182c-.089.045-.206.045-.439.045h-4.5c-1.4 0-2.1 0-2.635-.272A2.5 2.5 0 0 1 1.94 15.3c-.272-.534-.272-1.235-.272-2.635V7.332Zm3.48-.305a.833.833 0 0 1 1.158-.215L9.53 9.023a.833.833 0 0 0 .943 0l3.224-2.211a.833.833 0 1 1 .942 1.374l-3.223 2.211a2.5 2.5 0 0 1-2.829 0L5.363 8.186a.833.833 0 0 1-.216-1.159Z"
      fill={props.color || "#141416"}
    />
  </svg>
);

export default SmsSearchSvg;
