import * as React from 'react'
import { IIconProps } from 'types'

function ContinueSvg(props: IIconProps) {
  return (
    <svg width='20' height='20' viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
      <path
        d='M12.2814 4.89841C15.2176 6.57257 16.6857 7.40964 17.1783 8.5025C17.6081 9.45573 17.6081 10.5443 17.1783 11.4975C16.6857 12.5904 15.2176 13.4274 12.2814 15.1016C9.34515 16.7757 7.87705 17.6128 6.67237 17.4878C5.62159 17.3787 4.66702 16.8344 4.04598 15.9903C3.33398 15.0225 3.33398 13.3483 3.33398 10C3.33398 6.65169 3.33398 4.97753 4.04598 4.00973C4.66702 3.16557 5.62159 2.62129 6.67237 2.51222C7.87705 2.38718 9.34515 3.22426 12.2814 4.89841Z'
        stroke={props.color ?? '#241A00'}
        strokeWidth='1.3'
      />
    </svg>
  )
}

export default ContinueSvg
