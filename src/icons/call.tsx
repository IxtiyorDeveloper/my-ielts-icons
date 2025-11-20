import * as React from "react";
import { IIconProps } from "types";

function CallSvg(props: IIconProps) {
  return (
    <svg
      width={props.width || 24}
      height={props.height || 24}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M1.974.689l-.643.643C-.656 3.32-1.336 10.665 5.997 17.997c7.332 7.333 14.665 6.666 16.665 4.666l.655-.654a2.333 2.333 0 00-.356-3.59l-4.04-2.694a2.333 2.333 0 00-2.944.292l-1.398 1.398c-.357.357-.884.476-1.332.243-.817-.425-2.234-1.311-3.917-2.994-1.683-1.683-2.57-3.1-2.994-3.917-.233-.448-.114-.975.244-1.332l1.397-1.398a2.333 2.333 0 00.292-2.943L5.585 1.047A2.346 2.346 0 001.974.69z"
        fill={props.color || "#FCFCFD"}
      />
    </svg>
  );
}

export default CallSvg;
