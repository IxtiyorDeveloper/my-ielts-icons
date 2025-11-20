import * as React from "react"
import {IIconProps} from "types";

const StudyingSvg = (props: IIconProps) => (
  <svg
    width={props.width || 20}
    height={props.height || 20}
    fill='none'
    viewBox='0 0 20 20'
    xmlns='http://www.w3.org/2000/svg'
    {...props}
  >
    <path
      d='M3.75 10.417V8.962a1.04 1.04 0 0 1 1.1-1.044c1.811.058 3.58.56 5.15 1.463a11.04 11.04 0 0 1 5.15-1.463 1.039 1.039 0 0 1 1.1 1.044v1.455M3.75 13.75v1.43a.838.838 0 0 0 .803.83A10.377 10.377 0 0 1 10 17.5a10.377 10.377 0 0 1 5.447-1.49.838.838 0 0 0 .803-.83v-1.43M9.999 9.38v8.12'
      stroke={props.color || "#777E91"}
      strokeWidth={1.5}
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <circle
      cx={9.999}
      cy={3.958}
      r={2.292}
      stroke={props.color || "#777E91"}
      strokeWidth={1.5}
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <path
      clipRule='evenodd'
      d='M3.333 10.416h.834c.92 0 1.666.747 1.666 1.667v0c0 .92-.746 1.667-1.666 1.667h-.834a.833.833 0 0 1-.833-.834V11.25c0-.46.373-.834.833-.834ZM16.667 13.75h-.834c-.92 0-1.666-.746-1.666-1.667v0c0-.92.746-1.666 1.666-1.666h.834c.46 0 .833.373.833.833v1.667c0 .46-.373.833-.833.833Z'
      stroke={props.color || "#777E91"}
      strokeWidth={1.5}
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </svg>
)

export default StudyingSvg;
