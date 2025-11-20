import * as React from 'react'
import { IIconProps } from '../types'

function SvgComponent(props: IIconProps) {
  return (
    <svg width={20} height={20} viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
      <path
        d='M12.367 3a.842.842 0 01.525.173.99.99 0 01.337.477c.065.194.074.405.026.605-.048.2-.152.378-.296.51L7.447 9.98l5.516 5.216a.97.97 0 01.248.303 1.096 1.096 0 01.083.796 1.033 1.033 0 01-.18.358.918.918 0 01-.294.248.832.832 0 01-.724.026.902.902 0 01-.308-.226l-6.306-5.957a.994.994 0 01-.233-.341 1.087 1.087 0 010-.835.994.994 0 01.233-.341l6.306-5.976A.857.857 0 0112.367 3z'
        fill={props.color ?? '#23262F'}
      />
    </svg>
  )
}

export default SvgComponent
