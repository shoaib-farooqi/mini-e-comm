import React from 'react'

type ContainerProps = {
  className?: string
  children?: React.ReactNode
}

const Container: React.FC<ContainerProps> = ({ className = '', children }) => {
  return (
    <div className={`max-w-[1500px] ${className}`}>
      {children}
    </div>
  )
}

export default Container