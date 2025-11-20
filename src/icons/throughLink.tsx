import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const ThroughSvg: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 14}
    height={props.height || 14}
    fill="none"
    viewBox="0 0 14 14"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M9.332 1.75h2.917v2.917M8.168 5.833l4.083-4.083M11.083 8.168v2.917c0 .644-.522 1.166-1.166 1.166h-7a1.166 1.166 0 0 1-1.167-1.166v-7c0-.645.522-1.167 1.167-1.167h2.916"
      stroke={props.color || "#FCFCFD"}
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default ThroughSvg;
