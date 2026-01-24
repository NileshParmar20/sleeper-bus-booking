import * as React from "react";

// 1. ADD 'export' TO THE cn FUNCTION
export function cn(...inputs) {
  return inputs.filter(Boolean).join(" ");
}

// ============================================
// BUTTON COMPONENT
// ============================================
export const Button = React.forwardRef(({ className, variant = "default", ...props }, ref) => {
  const variants = {
    default: "bg-primary text-primary-foreground shadow hover:opacity-90",
    destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
    outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
    secondary: "bg-secondary text-secondary-foreground hover:opacity-90",
    ghost: "hover:bg-accent hover:text-accent-foreground",
  };

  return (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center rounded-lg text-sm font-medium transition-all focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 h-[44px] px-4 py-2 active:scale-[0.98]",
        variants[variant],
        className
      )}
      {...props}
    />
  );
});

// ============================================
// CARD COMPONENTS
// ============================================
export const Card = ({ className, ...props }) => (
  <div className={cn("rounded-lg border bg-card text-card-foreground shadow-sm", className)} {...props} />
);

export const CardHeader = ({ className, ...props }) => (
  <div className={cn("flex flex-col space-y-1.5 p-6", className)} {...props} />
);

export const CardTitle = ({ className, ...props }) => (
  <h3 className={cn("text-lg font-semibold leading-none tracking-tight", className)} {...props} />
);

export const CardContent = ({ className, ...props }) => (
  <div className={cn("p-6 pt-0", className)} {...props} />
);

// ============================================
// 2. ADD MISSING BADGE COMPONENT
// ============================================
export const Badge = ({ className, variant = "default", ...props }) => {
  const variants = {
    default: "bg-primary text-primary-foreground",
    secondary: "bg-secondary text-secondary-foreground",
    outline: "border border-border text-foreground"
  };
  return (
    <div className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors", variants[variant], className)} {...props} />
  );
};

// ============================================
// 3. ADD MISSING TABS COMPONENTS
// ============================================
export const Tabs = ({ children, defaultValue, onValueChange, className }) => {
  const [value, setValue] = React.useState(defaultValue);
  const handleValueChange = (val) => {
    setValue(val);
    if (onValueChange) onValueChange(val);
  };
  return (
    <div className={cn("w-full", className)}>
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child, { activeValue: value, onValueChange: handleValueChange });
        }
        return child;
      })}
    </div>
  );
};

export const TabsList = ({ children, activeValue, onValueChange, className }) => (
  <div className={cn("inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground", className)}>
    {React.Children.map(children, (child) => {
      if (React.isValidElement(child)) {
        return React.cloneElement(child, { activeValue, onValueChange });
      }
      return child;
    })}
  </div>
);

export const TabsTrigger = ({ value, activeValue, onValueChange, children, className }) => (
  <button
    onClick={() => onValueChange && onValueChange(value)}
    className={cn(
      "inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium transition-all",
      activeValue === value ? "bg-background text-foreground shadow-sm" : "hover:text-foreground",
      className
    )}
  >
    {children}
  </button>
);

// ============================================
// INPUT & LABEL
// ============================================
export const Input = React.forwardRef(({ className, type, ...props }, ref) => (
  <input
    type={type}
    className={cn(
      "flex h-[44px] w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
      className
    )}
    ref={ref}
    {...props}
  />
));

export const Label = ({ className, ...props }) => (
  <label className={cn("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70", className)} {...props} />
);