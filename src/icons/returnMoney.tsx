import * as React from "react";
import { IIconProps } from "types";

const SvgComponent = (props: IIconProps) => (
  <svg
    width={props.width || 18}
    height={props.height || 18}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 18 18"
    {...props}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M4.5 15.75H3a.75.75 0 0 1-.75-.75v-4.5A.75.75 0 0 1 3 9.75h1.5a.75.75 0 0 1 .75.75V15a.75.75 0 0 1-.75.75Z"
      fill={props.color || "#44B26B"}
    />
    <path
      d="M9.75 12.75h1.75c.325 0 .64-.105.9-.3l1.812-1.359a1.136 1.136 0 0 1 1.485.106v0a1.135 1.135 0 0 1 0 1.607l-1.555 1.554a3.003 3.003 0 0 1-1.533.82l-2.197.44a2.999 2.999 0 0 1-1.317-.031l-1.987-.497A2.968 2.968 0 0 0 6.38 15H5.25"
      fill={props.color || "#44B26B"}
      strokeWidth={1.125}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9.75 12.75h1.114c.627 0 1.136-.508 1.136-1.136v-.228c0-.52-.355-.975-.86-1.101l-1.72-.43a3.529 3.529 0 0 0-.854-.105v0c-.695 0-1.375.206-1.953.592l-1.363.908"
      fill={props.color || "#44B26B"}
      strokeWidth={1.125}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      clipRule="evenodd"
      d="M8 7.5h6.5c.69 0 1.25-.56 1.25-1.25v-3.5c0-.69-.56-1.25-1.25-1.25H8c-.69 0-1.25.56-1.25 1.25v3.5c0 .69.56 1.25 1.25 1.25Z"
      fill={props.color || "#44B26B"}
      strokeWidth={1.125}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12.046 3.704a1.125 1.125 0 1 1-1.591 1.592 1.125 1.125 0 0 1 1.591-1.592"
      fill={props.color || "#44B26B"}
      strokeWidth={1.125}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default SvgComponent;
