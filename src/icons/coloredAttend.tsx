import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const AttendSvg: FC<IIconProps> = (props) => (
  <svg
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    width={props.width ?? 16}
    height={props.height ?? 16}
    {...props}
  >
    <path
      d="M6.992 1.437c.366-.906 1.648-.906 2.014 0l1.402 3.475c.05.127.17.215.306.226l3.521.287c.955.078 1.348 1.264.629 1.897l-2.672 2.35a.362.362 0 0 0-.115.35l.855 3.884c.213.97-.88 1.694-1.69 1.117l-3.033-2.16a.362.362 0 0 0-.42 0l-3.033 2.16c-.81.577-1.903-.147-1.69-1.117l.855-3.884a.362.362 0 0 0-.115-.35l-2.672-2.35c-.72-.633-.326-1.819.628-1.897l3.522-.287a.362.362 0 0 0 .306-.226l1.402-3.475Z"
      fill={props.color || "#353945"}
    />
  </svg>
);

export default AttendSvg;
