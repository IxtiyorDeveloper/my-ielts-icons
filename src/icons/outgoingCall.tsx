import * as React from "react";
import { IIconProps } from "types";

function OutgoingCall(props: IIconProps) {
  return (
    // <svg
    //   width={props.width || 24}
    //   height={props.height || 24}
    //   viewBox="0 0 24 24"
    //   fill="none"
    //   xmlns="http://www.w3.org/2000/svg"
    //   {...props}
    // >
    //   <path
    //     fillRule="evenodd"
    //     clipRule="evenodd"
    //     d="M10.13 13.873a12.635 12.635 0 01-2.637-3.81.75.75 0 01.166-.826l.819-.82c.67-.67.67-1.62.085-2.205L7.39 5.039a2 2 0 00-2.828 0l-.652.65c-.741.742-1.05 1.81-.85 2.87.494 2.614 2.012 5.475 4.46 7.924 2.45 2.449 5.31 3.967 7.924 4.46 1.06.2 2.129-.108 2.87-.85l.65-.65a2 2 0 000-2.828l-1.172-1.173a1.5 1.5 0 00-2.122 0l-.902.904a.749.749 0 01-.828.166 12.678 12.678 0 01-3.81-2.64z"
    //     fill={props.color || "#FCFCFD"}
    //   />
    //   <path
    //     d="M21 9V3h-6M15 9l6-6"
    //     fill={props.color || "#FCFCFD"}
    //     strokeWidth={1.8}
    //     strokeLinecap="round"
    //     strokeLinejoin="round"
    //   />
    // </svg>
    <svg
      width={props.width || 24}
      height={props.height || 24}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M6.754 9.249a8.423 8.423 0 01-1.759-2.54.5.5 0 01.11-.551l.547-.546c.447-.447.447-1.08.056-1.47l-.782-.783a1.333 1.333 0 00-1.885 0l-.435.434c-.494.494-.7 1.207-.566 1.914.329 1.742 1.341 3.649 2.974 5.282 1.632 1.632 3.54 2.644 5.282 2.974.706.133 1.419-.073 1.913-.567l.434-.434c.52-.52.52-1.365 0-1.885l-.782-.782a1 1 0 00-1.414 0l-.602.602a.499.499 0 01-.551.11 8.452 8.452 0 01-2.54-1.758z"
        fill={props.color || "#FCFCFD"}
        stroke={props.color || "#FCFCFD"}
        strokeWidth={0.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 6V2h-4M10 6l4-4"
        fill={props.color || "#FCFCFD"}
        strokeWidth={1.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default OutgoingCall;
