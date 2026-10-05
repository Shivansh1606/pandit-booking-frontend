//frontend/src/components/ui/button.jsx
import * as React from "react"
import { elementProps, PropTypes } from "./propTypes"
import { Slot } from "@radix-ui/react-slot"
import { buttonVariants } from "./buttonVariants";

import { cn } from "@/lib/utils"

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button"
  return (
    (<Comp
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props} />)
  );
})
Button.displayName = "Button"
Button.propTypes = { ...elementProps, variant: PropTypes.oneOf(["default", "destructive", "outline", "secondary", "ghost", "link"]), size: PropTypes.oneOf(["default", "sm", "lg", "xl", "icon"]), asChild: PropTypes.bool }

export { Button }
