import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const FlowSvg: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 20}
    height={props.height || 20}
    fill="none"
    viewBox="0 0 20 20"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M1.953 13.839a.417.417 0 0 0-.285.395V15c0 .92.746 1.666 1.667 1.666h13.333c.92 0 1.667-.746 1.667-1.666v-4.1a.417.417 0 0 0-.549-.394l-5.394 1.798a2.5 2.5 0 0 1-1.397.053l-2.392-.598a.832.832 0 0 0-.465.018L1.953 13.84ZM15.9 3.527a1.667 1.667 0 0 1 2.435 1.479v3.26c0 .179-.115.338-.285.395l-6.185 2.061a.834.834 0 0 1-.466.018l-2.392-.598a2.5 2.5 0 0 0-1.396.054l-5.395 1.798a.417.417 0 0 1-.548-.395v-1.95c0-.597.32-1.15.84-1.446L7.63 5.276a1.667 1.667 0 0 1 1.232-.17l2.395.599c.198.049.406.024.587-.07l4.055-2.108Z"
      fill={props.color || "#777E91"}
    />
  </svg>
);

export default FlowSvg;
