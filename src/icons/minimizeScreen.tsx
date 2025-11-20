import * as React from "react";
import { IIconProps } from "types";

function MinimizeScreenSvg(props: IIconProps) {
  return (
    <svg
      width={props.width ?? 14}
      height={props.height ?? 14}
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M4.083 1.742A2.333 2.333 0 001.75 4.076v1.75a.584.584 0 001.167 0v-1.75c0-.645.522-1.167 1.166-1.167h1.75a.584.584 0 000-1.167h-1.75zm4.084 0a.584.584 0 000 1.167h1.75c.644 0 1.166.522 1.166 1.167v1.75a.584.584 0 001.167 0v-1.75a2.333 2.333 0 00-2.333-2.334h-1.75zM2.333 7.576a.584.584 0 00-.583.583v1.75a2.333 2.333 0 002.333 2.333h1.75a.584.584 0 000-1.167h-1.75A1.166 1.166 0 012.917 9.91v-1.75a.584.584 0 00-.584-.583zm9.334 0a.584.584 0 00-.584.583v1.75c0 .644-.522 1.166-1.166 1.166h-1.75a.584.584 0 000 1.167h1.75A2.334 2.334 0 0012.25 9.91v-1.75a.584.584 0 00-.583-.583z"
        fill={props.color ?? "#FCFCFD"}
      />
    </svg>
  );
}

export default MinimizeScreenSvg;
