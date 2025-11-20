import * as React from "react";
import { IIconProps } from "types";

function MaximizeCall(props: IIconProps) {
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
        d="M5.835 1.172a.583.583 0 00-.584.583v2.37c0 .63-.508 1.13-1.166 1.13H1.75a.583.583 0 000 1.167h2.334c1.293 0 2.333-1.012 2.333-2.297v-2.37a.584.584 0 00-.583-.583zm2.333 0a.584.584 0 00-.583.583v2.37c0 1.285 1.04 2.297 2.333 2.297h2.333a.584.584 0 000-1.167H9.918c-.658 0-1.167-.5-1.167-1.13v-2.37a.584.584 0 00-.583-.583zM1.751 7.589a.583.583 0 000 1.166h2.334c.656 0 1.166.498 1.166 1.13v2.37a.583.583 0 001.167 0v-2.37c0-1.285-1.04-2.296-2.333-2.296H1.75zm8.167 0c-1.293 0-2.333 1.012-2.333 2.297v2.37a.583.583 0 001.166 0v-2.37c0-.63.509-1.13 1.167-1.13h2.333a.584.584 0 000-1.167H9.918z"
        fill={props.color || "#fff"}
      />
    </svg>
  );
}

export default MaximizeCall;
