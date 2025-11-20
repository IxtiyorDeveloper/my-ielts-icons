import * as React from "react";
import { IIconProps } from "types";

const SvgComponent = (props: IIconProps) => (
  <svg
    viewBox="0 0 22 22"
    width={props.width || 22}
    height={props.height || 22}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      clipRule="evenodd"
      d="M11.666 3.496c.352 0 .666.221.785.552l.423 1.18a.839.839 0 0 0 .369.44l1.256.725c.171.099.37.133.565.099l1.234-.223a.834.834 0 0 1 .87.403l.668 1.15a.834.834 0 0 1-.084.956l-.81.957a.834.834 0 0 0-.197.539v1.45c0 .198.07.389.198.54l.81.956c.226.27.26.651.083.955l-.667 1.151a.834.834 0 0 1-.87.403l-1.234-.222a.834.834 0 0 0-.565.098l-1.256.726a.839.839 0 0 0-.369.44l-.423 1.18a.833.833 0 0 1-.786.551h-1.333a.834.834 0 0 1-.785-.552l-.423-1.18a.841.841 0 0 0-.368-.44L7.5 15.606c-.17-.098-.37-.133-.565-.098l-1.233.223a.834.834 0 0 1-.872-.404l-.667-1.15a.834.834 0 0 1 .084-.956l.81-.957a.834.834 0 0 0 .197-.538v-1.451a.834.834 0 0 0-.198-.539l-.8-.957a.834.834 0 0 1-.084-.955l.667-1.15a.834.834 0 0 1 .87-.404l1.234.223c.194.034.394 0 .564-.099l1.257-.725c.17-.1.3-.255.368-.44l.424-1.18a.834.834 0 0 1 .777-.552h1.333Z"
      stroke={props.color || "#777E91"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle
      cx={11}
      cy={11}
      r={2.293}
      stroke={props.color || "#777E91"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default SvgComponent;
