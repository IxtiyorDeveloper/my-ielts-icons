import * as React from "react";
import { IIconProps } from "types";

const DownloadSvg = (props: IIconProps) => (
  <svg
    width={props.width || 14}
    height={props.height || 14}
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M6.999 9.917V1.75M11.665 12.25H2.332M9.916 7 6.999 9.917 4.082 7"
      stroke={props.color || "#E92857"}
      strokeWidth={1.05}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default DownloadSvg;
