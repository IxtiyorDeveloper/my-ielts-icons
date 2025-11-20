import * as React from "react";
import { IIconProps } from "../types";

const SvgComponent = (props: IIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props?.width ?? 15}
    height={props?.height ?? 18}
    viewBox="0 0 15 18"
    fill="none"
    {...props}
  >
    <path
      fill={props?.color ?? "#fff"}
      fillRule="evenodd"
      d="m12.897 11.222.219-1.571.183-1.33c.112-.834.168-1.25-.08-1.535-.25-.285-.678-.285-1.534-.285H3.684c-.856 0-1.284 0-1.533.285-.25.285-.193.701-.08 1.534.054.406.115.847.183 1.33l.218 1.572c.238 1.707.357 2.56.608 3.246.472 1.282 1.286 2.237 2.258 2.647.52.22 1.128.22 2.347.22 1.218 0 1.827 0 2.347-.22.971-.41 1.786-1.365 2.257-2.647.252-.685.37-1.539.608-3.246ZM6.643 8.168a.625.625 0 1 0-1.25 0v6.667a.625.625 0 1 0 1.25 0V8.168Zm3.333 0a.625.625 0 0 0-1.25 0v6.667a.625.625 0 1 0 1.25 0V8.168Z"
      clipRule="evenodd"
    />
    <path
      fill={props?.color ?? "#fff"}
      d="M7.685.043a3.958 3.958 0 0 0-3.959 3.958v.209H1.018a.625.625 0 0 0 0 1.25H14.35a.625.625 0 1 0 0-1.25h-2.708V4A3.958 3.958 0 0 0 7.685.043Z"
    />
  </svg>
);
export default SvgComponent;
